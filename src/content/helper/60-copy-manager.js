import { copyTextToClipboard, createElement, createSvgIconNode, setButtonIcon } from './10-base.js';
import { FORMULA_SELECTOR, readFormulaSource, formatFormula } from './58-formula-source.js';
import { RuntimeScope, isHelperMutation, isInEditor } from './15-runtime.js';
// Chrome Extension Content Script - ChatGPT Helper Copy Manager


// ==================== 阶段3：复制管理器 ====================

function getTableCellMarkdown(cell) {
    const parts = [];
    let prose = '';

    function visit(node) {
        if (node.nodeType === Node.TEXT_NODE) {
            prose += node.nodeValue;
            return;
        }
        if (node.nodeType !== Node.ELEMENT_NODE) return;
        const { display, visibility } = getComputedStyle(node);
        if (display === 'none' || visibility === 'hidden') return;
        if (node.localName === 'br') {
            prose += ' ';
            return;
        }

        if (node.matches(FORMULA_SELECTOR)) {
            const formula = readFormulaSource(node);
            if (formula?.root === node && formula.latex) {
                // Markdown table cells occupy one line, including display formulas.
                parts.push(prose.replace(/\s+/g, ' '), `$${formula.latex.replace(/[\r\n]+/g, ' ')}$`);
                prose = '';
                return;
            }
            const visual = formula?.root === node && node.querySelector('.katex-html');
            if (visual) {
                prose += visual.innerText;
                return;
            }
        }

        const block = !display.startsWith('inline') && display !== 'contents';
        if (block) prose += ' ';
        if (node.querySelector(FORMULA_SELECTOR)) node.childNodes.forEach(visit);
        else prose += node.innerText ?? node.textContent;
        if (block) prose += ' ';
    }

    visit(cell);
    parts.push(prose.replace(/\s+/g, ' '));
    return parts.join('').trim().replace(/\|/g, '\\|');
}

/**
 * 复制管理器
 * 负责公式双击复制、表格 Markdown 复制等功能
 */
class CopyManager {
    constructor(settings, showToastFunc, i18n, adapter) {
        this.settings = settings;
        this.showToast = showToastFunc || (() => { });
        this.t = i18n || ((key) => key);
        this.formulaCopyInitialized = false;
        this.tableCopyInitialized = false;
        this.formulaDblClickHandler = null;
        this.adapter = adapter;
        this.tableScope = null;
        this.tableMain = null;
        this.tableButtons = new Map();
    }

    // ==================== Formula Copy ====================

    /**
     * 初始化公式双击复制功能
     * 适配 ChatGPT 的公式元素结构
     */
    initFormulaCopy() {
        if (this.formulaCopyInitialized) return;
        this.formulaCopyInitialized = true;

        // 注入 CSS
        const styleId = 'chatgpt-helper-formula-copy-style';
        if (!document.getElementById(styleId)) {
            const style = document.createElement('style');
            style.id = styleId;
            style.textContent = `
                :is(${FORMULA_SELECTOR}):not(pre *):not(code *):not([contenteditable="true"] *) {
                    cursor: copy;
                }
                .katex:hover, math:not(.katex *):hover,
                [data-latex]:not(:has(.katex)):hover,
                [data-math]:not(:has(.katex)):hover,
                [data-formula]:not(:has(.katex)):hover {
                    outline: 1px solid var(--gh-primary, #64748b);
                    outline-offset: 3px;
                    border-radius: 3px;
                }
            `;
            document.head.appendChild(style);
        }

        // 双击事件委托处理
        this.formulaDblClickHandler = async (event) => {
            if (this.settings.formulaCopy?.enabled === false) return;
            const formula = readFormulaSource(event.target);
            if (!formula) return;
            event.preventDefault();
            event.stopPropagation();
            const copyText = formatFormula(formula);
            if (!copyText) {
                this.showToast(this.t('formulaSourceUnavailable'));
                return;
            }
            const copied = await copyTextToClipboard(copyText);
            this.showToast(this.t(copied ? 'formulaCopied' : 'copyFailed'));
        };

        document.addEventListener('dblclick', this.formulaDblClickHandler, true);
    }

    /**
     * 销毁公式双击复制功能
     */
    destroyFormulaCopy() {
        this.formulaCopyInitialized = false;

        const style = document.getElementById('chatgpt-helper-formula-copy-style');
        if (style) style.remove();

        if (this.formulaDblClickHandler) {
            document.removeEventListener('dblclick', this.formulaDblClickHandler, true);
            this.formulaDblClickHandler = null;
        }
    }

    // ==================== Table Copy ====================

    /**
     * 初始化表格 Markdown 复制功能
     */
    initTableCopy() {
        if (this.tableCopyInitialized) return;
        this.tableCopyInitialized = true;
        this.refreshContext();
    }

    refreshContext(main = this.adapter.getChatContainer()) {
        if (!this.tableCopyInitialized || main === this.tableMain) return;
        this.releaseTableControls();
        if (!main) return;
        const scope = this.tableScope = new RuntimeScope();
        this.tableMain = main;
        main.querySelectorAll('table').forEach(table => this.injectTableButton(table));
        scope.observe(main, { childList: true, subtree: true }, records => {
            let reconcile = false;
            const tables = new Set();
            for (const record of records) {
                if (isInEditor(record.target) || isHelperMutation(record)) continue;
                for (const node of record.addedNodes) {
                    if (node.nodeType !== 1 || isInEditor(node)) continue;
                    if (node.matches('table')) tables.add(node);
                    node.querySelectorAll('table').forEach(table => tables.add(table));
                }
                if (!reconcile) {
                    reconcile = Array.from(record.removedNodes).some(node => node.nodeType === 1 &&
                        (node.matches('table, .chatgpt-helper-table-copy-btn') || node.querySelector('table')));
                }
            }
            if (reconcile) {
                for (const [table, button] of this.tableButtons) {
                    if (main.contains(table) && table.nextElementSibling === button) continue;
                    this.tableButtons.delete(table);
                    button.remove();
                    tables.add(table);
                }
            }
            tables.forEach(table => this.injectTableButton(table));
        });
    }

    injectTableButton(table) {
        if (!this.tableMain.contains(table) || isInEditor(table) || this.tableButtons.has(table)) return;

        const label = this.t('copyAsMarkdown');
        const button = createElement('button', {
            className: 'chatgpt-helper-table-copy-btn', type: 'button',
            title: label, 'aria-label': label, 'data-gh-owned': 'table-copy'
        });
        button.appendChild(createSvgIconNode('list', { size: 14 }));
        const scope = this.tableScope;
        button.addEventListener('click', async event => {
            event.stopPropagation();
            if (!this.adapter.getChatContainer()?.contains(table)) return;
            const markdown = this.tableToMarkdown(table);
            const copied = Boolean(markdown) && await copyTextToClipboard(markdown);
            if (scope.disposed || !button.isConnected) return;
            this.showToast(this.t(copied ? 'tableCopied' : 'copyFailed'));
            if (copied) {
                setButtonIcon(button, 'check', { size: 14 });
                scope.schedule(button, () => setButtonIcon(button, 'list', { size: 14 }), 1000);
            }
        });
        table.after(button);
        this.tableButtons.set(table, button);
    }

    /**
     * 表格转 Markdown
     */
    tableToMarkdown(table) {
        const lines = [];
        for (const row of table.rows) {
            const { cells } = row;
            if (cells.length === 0) continue;
            const cellTexts = Array.from(cells, getTableCellMarkdown);
            lines.push('| ' + cellTexts.join(' | ') + ' |');
            if (lines.length === 1) {
                const alignments = Array.from(cells).map((cell) => {
                    const { textAlign, direction } = getComputedStyle(cell);
                    if (textAlign === 'center') return ':---:';
                    if (textAlign === 'right' || textAlign === (direction === 'rtl' ? 'start' : 'end')) return '---:';
                    return '---';
                });
                lines.push('| ' + alignments.join(' | ') + ' |');
            }
        }

        return lines.join('\n');
    }

    /**
     * 销毁表格复制功能
     */
    destroyTableCopy() {
        this.tableCopyInitialized = false;
        this.releaseTableControls();
    }

    releaseTableControls() {
        this.tableScope?.dispose();
        this.tableScope = null;
        this.tableMain = null;
        for (const button of this.tableButtons.values()) button.remove();
        this.tableButtons.clear();
    }

    /**
     * 初始化所有复制功能
     */
    init() {
        if (this.settings.formulaCopy?.enabled !== false) {
            this.initFormulaCopy();
        }
        if (this.settings.tableCopy?.enabled !== false) {
            this.initTableCopy();
        }
    }

    /**
     * 销毁所有复制功能
     */
    destroy() {
        this.destroyFormulaCopy();
        this.destroyTableCopy();
    }
}

export { CopyManager };
