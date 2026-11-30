import { useEffect, useRef } from 'react';
import { useAnimations } from '../core/motion.config';
import { useAgentTimeline } from '../sequences/AgentTimeline';

// React Bits Magic Bento: use a shared pointer to illuminate nearby tile edges.
export function MagicBento({ children, className = '', itemKey }) {
  const grid = useRef(null);
  const enabled = useAnimations();
  useAgentTimeline(grid);

  useEffect(() => {
    const container = grid.current;
    const cards = [...container.querySelectorAll('.agent-tile')];
    let bounds = [];
    let handle;
    let pointer;
    const measure = () => { bounds = cards.map(card => card.getBoundingClientRect()); };
    function draw() {
      handle = undefined;
      for (const [index, card] of cards.entries()) {
        const box = bounds[index];
        const x = pointer.x - box.left;
        const y = pointer.y - box.top;
        const gap = Math.hypot(
          Math.max(0, -x, x - box.width),
          Math.max(0, -y, y - box.height)
        );
        const glow = Math.max(0, 1 - gap / 112);
        card.style.setProperty('--edge-intensity', glow.toFixed(3));
        if (!glow) continue;
        card.style.setProperty('--light-x', x + 'px');
        card.style.setProperty('--light-y', y + 'px');
      }
    }
    function move(event) {
      if (!enabled || event.pointerType !== 'mouse') return;
      pointer = { x: event.clientX, y: event.clientY };
      handle ??= requestAnimationFrame(draw);
    }
    function reset() {
      cancelAnimationFrame(handle);
      handle = undefined;
      for (const card of cards) {
        for (const name of ['--light-x', '--light-y', '--edge-intensity']) card.style.removeProperty(name);
      }
    }
    container.addEventListener('pointermove', move);
    container.addEventListener('pointerleave', reset);
    container.addEventListener('pointerenter', measure);
    window.addEventListener('scroll', measure, { passive: true });
    const resize = new ResizeObserver(measure);
    resize.observe(container);
    measure();
    return () => {
      reset();
      container.removeEventListener('pointermove', move);
      container.removeEventListener('pointerleave', reset);
      container.removeEventListener('pointerenter', measure);
      window.removeEventListener('scroll', measure);
      resize.disconnect();
    };
  }, [enabled, itemKey]);
  return <ul ref={grid} className={'agent-bento magic-bento ' + className}>{children}</ul>;
}
