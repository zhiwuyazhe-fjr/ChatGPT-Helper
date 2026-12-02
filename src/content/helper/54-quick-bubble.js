import { clampNumber } from './10-base.js';

export function bindQuickBubble(group, bubble, minimize, initialState, save) {
    let state = initialState;
    let drag = null;
    let suppressPointerClick = false;

    const render = () => {
        group.classList.toggle('minimized', state.minimized);
        group.dataset.dockEdge = state.edge;
        group.style.setProperty('--gh-quick-bubble-position', state.position);
    };
    const commit = changes => {
        state = { ...state, ...changes };
        render();
        save(state);
    };

    minimize.addEventListener('click', () => {
        commit({ minimized: true });
        bubble.focus({ preventScroll: true });
    });
    bubble.addEventListener('click', event => {
        if (suppressPointerClick && event.detail > 0) {
            suppressPointerClick = false;
            return;
        }
        commit({ minimized: false });
        minimize.focus();
    });

    bubble.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0) return;
        const rect = group.getBoundingClientRect();
        drag = { id: event.pointerId, x: event.clientX, y: event.clientY, rect, moved: false };
        suppressPointerClick = false;
        bubble.setPointerCapture(event.pointerId);
    });
    const move = event => {
        if (!drag || event.pointerId !== drag.id) return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) < 5) return;
        drag.moved = true;
        const maxX = Math.max(0, innerWidth - drag.rect.width);
        const maxY = Math.max(0, innerHeight - drag.rect.height);
        drag.left = clampNumber(drag.rect.left + dx, 0, maxX);
        drag.top = clampNumber(drag.rect.top + dy, 0, maxY);
        group.classList.add('bubble-dragging');
        group.style.left = `${drag.left}px`;
        group.style.top = `${drag.top}px`;
    };
    const finish = event => {
        if (!drag || event.pointerId !== drag.id) return;
        const released = event.type === 'pointerup';
        if (released) move(event);
        const final = drag;
        drag = null;
        suppressPointerClick = final.moved;
        group.classList.remove('bubble-dragging');
        group.style.removeProperty('left');
        group.style.removeProperty('top');
        if (released && final.moved) {
            const travel = Math.max(0, innerHeight - final.rect.height);
            commit({
                edge: final.left + final.rect.width / 2 < innerWidth / 2 ? 'left' : 'right',
                position: travel > 0 ? final.top / travel : state.position
            });
        }
    };
    bubble.addEventListener('pointermove', move);
    bubble.addEventListener('pointerup', finish);
    bubble.addEventListener('pointercancel', finish);
    bubble.addEventListener('lostpointercapture', finish);
    render();
}
