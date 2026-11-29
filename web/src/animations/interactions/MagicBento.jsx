import { useEffect, useRef } from 'react';
import { useAnimations } from '../core/motion.config';
import { useAgentTimeline } from '../sequences/AgentTimeline';

// React Bits Magic Bento: use a shared pointer to illuminate nearby tile edges.
export function MagicBento({ children }) {
  const grid = useRef(null);
  const enabled = useAnimations();
  useAgentTimeline(grid);

  useEffect(() => {
    const container = grid.current;
    const cards = [...container.querySelectorAll('.agent-tile')];
    let handle;
    let pointer;
    function draw() {
      handle = undefined;
      for (const card of cards) {
        const bounds = card.getBoundingClientRect();
        const x = pointer.x - bounds.left;
        const y = pointer.y - bounds.top;
        const gap = Math.hypot(
          Math.max(0, -x, x - bounds.width),
          Math.max(0, -y, y - bounds.height)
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
    return () => {
      reset();
      container.removeEventListener('pointermove', move);
      container.removeEventListener('pointerleave', reset);
    };
  }, [enabled]);
  return <ul ref={grid} className="agent-bento magic-bento">{children}</ul>;
}
