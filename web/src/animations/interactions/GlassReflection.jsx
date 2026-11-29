import { pointerPosition } from '../hooks/useMousePosition';
import { reducedMotion } from '../hooks/useReducedMotion';

function followPointer(event) {
  const surface = event.currentTarget;
  if (event.pointerType === 'touch' || reducedMotion() || surface.closest('[data-motion="paused"]')) return;
  const { x, y } = pointerPosition(event);
  surface.style.setProperty('--light-x', (x + 0.5) * 100 + '%');
  surface.style.setProperty('--light-y', (y + 0.5) * 100 + '%');
}

function resetPointer(event) {
  event.currentTarget.style.removeProperty('--light-x');
  event.currentTarget.style.removeProperty('--light-y');
}

export const responsiveSurface = { onPointerMove: followPointer, onPointerLeave: resetPointer };

export function GlassReflection() {
  return <span aria-hidden="true" className="glass-reflection" />;
}
