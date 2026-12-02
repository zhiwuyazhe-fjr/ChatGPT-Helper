import { clampNumber } from './10-base.js';

export function bindQuickBubble(group, bubble, minimize, initialState, save) {
    let state = initialState;
    let drag = null;
    let snap = null;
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

    const stopSnap = () => {
        const motion = snap;
        snap = null;
        motion?.cancel();
        group.classList.remove('bubble-snapping');
    };
    const snapFrom = ({ left, top }) => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const end = group.getBoundingClientRect();
        const dx = left - end.left;
        const dy = top - end.top;
        if (Math.hypot(dx, dy) < 1) return;

        group.classList.add('bubble-snapping');
        const motion = snap = group.animate(
            [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }],
            { duration: 220, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
        const settle = () => {
            if (snap === motion) stopSnap();
        };
        motion.finished.then(settle, settle);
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
        stopSnap();
        commit({ minimized: false });
        minimize.focus();
    });

    bubble.addEventListener('pointerdown', event => {
        if (!event.isPrimary || event.button !== 0) return;
        const rect = group.getBoundingClientRect();
        const logo = bubble.firstElementChild.getBoundingClientRect();
        // Keep the exposed cap under the pointer when its docked plate retracts.
        const left = logo.left + (logo.width - rect.width) / 2;
        drag = { id: event.pointerId, x: event.clientX, y: event.clientY, rect, originLeft: left, moved: false };
        suppressPointerClick = false;
        bubble.setPointerCapture(event.pointerId);
    });
    const move = event => {
        if (!drag || event.pointerId !== drag.id) return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) < 5) return;
        if (!drag.moved) {
            stopSnap();
            drag.moved = true;
            group.classList.add('bubble-dragging');
        }
        const maxX = Math.max(0, innerWidth - drag.rect.width);
        const maxY = Math.max(0, innerHeight - drag.rect.height);
        drag.left = clampNumber(drag.originLeft + dx, 0, maxX);
        drag.top = clampNumber(drag.rect.top + dy, 0, maxY);
        group.style.transform = `translate(${drag.left}px, ${drag.top}px)`;
    };
    const finish = event => {
        if (!drag || event.pointerId !== drag.id) return;
        const released = event.type === 'pointerup';
        if (released) move(event);
        const final = drag;
        drag = null;
        suppressPointerClick = final.moved;
        if (!final.moved) return;
        group.classList.remove('bubble-dragging');
        group.style.removeProperty('transform');
        if (released) {
            const travel = Math.max(0, innerHeight - final.rect.height);
            commit({
                edge: final.left + final.rect.width / 2 < innerWidth / 2 ? 'left' : 'right',
                position: travel > 0 ? final.top / travel : state.position
            });
        }
        snapFrom(final);
    };
    bubble.addEventListener('pointermove', move);
    bubble.addEventListener('pointerup', finish);
    bubble.addEventListener('pointercancel', finish);
    bubble.addEventListener('lostpointercapture', finish);
    render();
}
