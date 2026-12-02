import { copyTextToClipboard, createElement, createSvgIconNode } from './10-base.js';
import { snapshotMessage } from './66-message-snapshot.js';
import { RuntimeScope, isHelperMutation, isInEditor } from './15-runtime.js';
import { CHAT_MESSAGE_SELECTOR } from './80-chatgpt-adapter.js';
// Chrome Extension Content Script - ChatGPT Helper Message Select Manager
// 支持勾选对话中的部分消息，悬浮工具条提供 MD/JSON/TXT 导出与复制


class MessageSelectManager {
    constructor(config = {}) {
        this.t = config.t || ((key) => key);
        this.showToast = config.onToast || ((msg) => {});
        this.scope = null;
        this.adapter = config.adapter;
        this.onImageExport = config.onImageExport;
        this.listeners = new Set();
        this.route = null;
        this.main = null;
        this.toolbar = null;
        this.managedTurns = new Set();
        // 勾选时保存内容快照（纯数据，不持有 DOM 引用）：
        // 长对话被虚拟化回收后仍可导出，也不会造成内存泄漏
        this.selections = [];
    }

    start() {
        if (!this.scope) this.refreshContext();
    }

    stop() {
        if (!this.scope) return;
        this.scope.dispose();
        this.scope = null;
        this.main = null;
        this.selections = [];
        this.removeToolbar();
        for (const turn of this.managedTurns) this.removeTurnControls(turn);
        this.managedTurns.clear();
    }

    findTurns() {
        return this.adapter.getChatMessages(this.main).filter(message => ['user', 'assistant'].includes(this.adapter.getMessageRole(message)));
    }

    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    notify() { this.listeners.forEach(listener => listener()); }

    refreshContext(main = this.adapter.getChatContainer()) {
        const path = location.pathname;
        if (this.scope && this.route === path && this.main === main) return;
        this.scope?.dispose();
        const scope = this.scope = new RuntimeScope();
        this.route = path;
        this.main = main;
        this.clearSelection();
        if (main) {
            scope.observe(main, {
                childList: true,
                subtree: true,
                attributes: true,
                attributeFilter: ['data-message-id', 'data-message-author-role', 'data-chatgpt-selection-message-id',
                    'data-content-search-unit-key', 'data-chatgpt-search-unit-key', 'data-turn-key', 'data-turn',
                    'data-testid', 'data-user-message-bubble', 'hidden', 'aria-hidden']
            }, records => {
                const needsSync = records.some(record => {
                    if (isInEditor(record.target) || isHelperMutation(record)) return false;
                    if (record.type === 'attributes') {
                        return record.target.matches(CHAT_MESSAGE_SELECTOR) ||
                            Boolean(record.target.querySelector(CHAT_MESSAGE_SELECTOR)) ||
                            record.target.classList.contains('gh-msg-select-turn');
                    }
                    const hasMessage = node => node.nodeType === 1 &&
                        (node.matches(CHAT_MESSAGE_SELECTOR) || node.querySelector(CHAT_MESSAGE_SELECTOR));
                    return Array.from(record.addedNodes).some(hasMessage) ||
                        Array.from(record.removedNodes).some(node => hasMessage(node) ||
                            (this.managedTurns.has(record.target) && node.matches?.('.gh-msg-select-check')));
                });
                if (needsSync) scope.schedule('turns', () => this.syncTurns(), 120);
            });
        }
        this.syncTurns();
    }

    syncTurns() {
        const selectedIds = new Set(this.selections.map(item => item.id));
        const turns = new Set(this.findTurns());
        for (const turn of this.managedTurns) {
            if (!turns.has(turn)) this.removeTurnControls(turn);
        }
        this.managedTurns = turns;
        turns.forEach(turn => {
            const selected = selectedIds.has(this.adapter.getMessageIdentity(turn));
            turn.classList.toggle('gh-msg-selected', selected);
            const existing = turn.querySelector(':scope > .gh-msg-select-check');
            if (existing) {
                existing.classList.toggle('checked', selected);
                if (existing.getAttribute('aria-pressed') !== String(selected)) {
                    existing.setAttribute('aria-pressed', String(selected));
                }
                return;
            }
            try {
                turn.classList.add('gh-msg-select-turn');
                const check = createElement('button', {
                    className: 'gh-msg-select-check',
                    type: 'button',
                    title: this.t('selectMessageTitle'),
                    'aria-label': this.t('selectMessageTitle'),
                    'aria-pressed': String(selected),
                    'data-gh-owned': 'selection'
                });
                check.appendChild(createSvgIconNode('check', { size: 11 }));
                check.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.toggle(turn, check);
                });
                turn.insertAdjacentElement('afterbegin', check);
            } catch (e) {
                // 单条消息失败不影响其他消息
            }
        });

        this.updateToolbar();
    }

    removeTurnControls(turn) {
        turn.querySelector(':scope > .gh-msg-select-check')?.remove();
        turn.classList.remove('gh-msg-select-turn', 'gh-msg-selected');
    }

    toggle(turn, check) {
        this.refreshContext();
        const order = this.findTurns().indexOf(turn);
        if (order === -1) return;
        const id = this.adapter.getMessageIdentity(turn);
        const existingIndex = this.selections.findIndex(item => item.id === id);
        if (existingIndex !== -1) {
            this.selections.splice(existingIndex, 1);
            turn.classList.remove('gh-msg-selected');
            if (check) {
                check.classList.remove('checked');
                check.setAttribute('aria-pressed', 'false');
            }
        } else {
            this.selections.push(snapshotMessage(this.adapter, turn, order));
            turn.classList.add('gh-msg-selected');
            if (check) {
                check.classList.add('checked');
                check.setAttribute('aria-pressed', 'true');
            }
        }
        this.updateToolbar();
        this.notify();
    }

    clearSelection() {
        this.selections = [];
        this.managedTurns.forEach(turn => {
            if (!turn.classList.contains('gh-msg-selected')) return;
            turn.classList.remove('gh-msg-selected');
            const check = turn.querySelector(':scope > .gh-msg-select-check');
            if (check) {
                check.classList.remove('checked');
                check.setAttribute('aria-pressed', 'false');
            }
        });
        this.updateToolbar();
        this.notify();
    }

    getConversationTitle() { return this.adapter.getSessionName() || 'ChatGPT'; }

    collectSelectedMessages() {
        // Resolve mounted nodes again (streaming edits / branch replacement), retain snapshots
        // for virtualized nodes, and always export in conversation order.
        this.refreshContext();
        if (this.selections.length === 0) return [];
        const current = new Map(this.findTurns().map(node => [this.adapter.getMessageIdentity(node), node]));
        return this.selections.map(item => current.has(item.id) ? snapshotMessage(this.adapter, current.get(item.id), item.order) : item)
            .sort((a, b) => a.order - b.order);
    }

    formatToMarkdown(title, messages, exportedAt) {
        const lines = [`# ${title}`, ''];
        lines.push(`> ${this.t('exportTimeLabel')}: ${exportedAt}`);
        lines.push('');
        messages.forEach((msg, index) => {
            const label = msg.role === 'user'
                ? `## 🧑 ${this.t('userRole')}`
                : '## 🤖 ChatGPT';
            lines.push(label);
            lines.push('');
            lines.push(msg.content);
            if (index < messages.length - 1) lines.push('');
        });
        return lines.join('\n');
    }

    formatToTxt(title, messages, exportedAt) {
        const lines = [`=== ${title} (${exportedAt}) ===`, ''];
        messages.forEach((msg) => {
            const label = msg.role === 'user'
                ? `[${this.t('userRole')}]`
                : '[ChatGPT]';
            lines.push(label);
            lines.push(msg.content);
            lines.push('');
        });
        return lines.join('\n');
    }

    formatToJson(title, messages, exportedAt) {
        return JSON.stringify({
            title,
            exportedAt,
            source: window.location && window.location.href ? window.location.href : '',
            messages: messages.map(({role, content}) => ({role, content}))
        }, null, 2);
    }

    sanitizeFilename(name) {
        return String(name || 'conversation')
            .replace(/[\\/:*?"<>|\r\n]+/g, '_')
            .replace(/\s+/g, ' ')
            .trim()
            .slice(0, 80) || 'conversation';
    }

    downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const link = createElement('a', {
            href: url,
            download: filename
        });
        document.body.appendChild(link);
        link.click();
        setTimeout(() => {
            link.remove();
            URL.revokeObjectURL(url);
        }, 1000);
    }

    exportSelected(format) {
        const messages = this.collectSelectedMessages();
        if (messages.length === 0) {
            this.showToast(this.t('selectedExportEmpty'));
            return;
        }
        const title = this.getConversationTitle();
        const exportedAt = new Date().toLocaleString();
        const stamp = new Date().toISOString().slice(0, 10);
        const baseName = `${this.sanitizeFilename(title)}-${stamp}`;
        try {
            if (format === 'md') {
                this.downloadFile(this.formatToMarkdown(title, messages, exportedAt),
                    `chatgpt-helper-${baseName}.md`, 'text/markdown');
            } else if (format === 'json') {
                this.downloadFile(this.formatToJson(title, messages, exportedAt),
                    `chatgpt-helper-${baseName}.json`, 'application/json');
            } else {
                this.downloadFile(this.formatToTxt(title, messages, exportedAt),
                    `chatgpt-helper-${baseName}.txt`, 'text/plain');
            }
            this.showToast(this.t('selectedExported'));
        } catch (e) {
            console.error('[ChatGPT Helper] 导出所选消息失败:', e);
            this.showToast(this.t('exportFailed'));
        }
    }

    async copySelected() {
        const messages = this.collectSelectedMessages();
        if (messages.length === 0) {
            this.showToast(this.t('selectedExportEmpty'));
            return;
        }
        const title = this.getConversationTitle();
        const markdown = this.formatToMarkdown(title, messages, new Date().toLocaleString());
        const ok = await copyTextToClipboard(markdown);
        this.showToast(ok ? this.t('selectedCopied') : this.t('copyFailed'));
    }

    ensureToolbar() {
        if (this.toolbar && this.toolbar.isConnected) return this.toolbar;
        this.toolbar = createElement('div', {
            // id 前缀用于被主题壁纸的"body 直属容器透明化"规则排除
            id: 'chatgpt-helper-msg-select-toolbar',
            className: 'gh-msg-select-toolbar',
            role: 'toolbar',
            'aria-label': 'ChatGPT Helper message export',
            'data-gh-owned': 'selection'
        });
        const count = createElement('span', { className: 'gh-msg-select-toolbar-count' });
        this.toolbar.appendChild(count);

        const makeBtn = (label, onClick, className = '') => {
            const btn = createElement('button', {
                className: `gh-msg-select-toolbar-btn ${className}`,
                type: 'button'
            }, label);
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                onClick();
            });
            return btn;
        };
        this.toolbar.appendChild(makeBtn(this.t('exportSelectedImage'), () => this.onImageExport?.()));
        this.toolbar.appendChild(makeBtn(this.t('exportSelectedMarkdown'), () => this.exportSelected('md')));
        this.toolbar.appendChild(makeBtn(this.t('exportSelectedJson'), () => this.exportSelected('json')));
        this.toolbar.appendChild(makeBtn(this.t('exportSelectedTxt'), () => this.exportSelected('txt')));
        this.toolbar.appendChild(makeBtn(this.t('copySelectedMessages'), () => {
            this.copySelected();
        }, 'secondary'));
        this.toolbar.appendChild(makeBtn(this.t('clearSelection'), () => this.clearSelection(), 'secondary'));

        const closeBtn = createElement('button', {
            className: 'gh-msg-select-toolbar-close',
            type: 'button',
            title: this.t('clearSelection'),
            'aria-label': this.t('clearSelection')
        });
        closeBtn.appendChild(createSvgIconNode('close', { size: 12 }));
        closeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.clearSelection();
        });
        this.toolbar.appendChild(closeBtn);

        document.body.appendChild(this.toolbar);
        return this.toolbar;
    }

    removeToolbar() {
        if (this.toolbar && this.toolbar.parentNode) {
            this.toolbar.parentNode.removeChild(this.toolbar);
        }
        this.toolbar = null;
    }

    updateToolbar() {
        const count = this.selections.length;
        if (count === 0) {
            if (this.toolbar) this.toolbar.classList.remove('open');
            return;
        }
        const toolbar = this.ensureToolbar();
        const countEl = toolbar.querySelector('.gh-msg-select-toolbar-count');
        if (countEl) {
            const label = (this.t('selectedMessagesCount') || '{count} selected').replace('{count}', String(count));
            if (countEl.textContent !== label) countEl.textContent = label;
        }
        toolbar.classList.add('open');
    }
}

export { MessageSelectManager };
