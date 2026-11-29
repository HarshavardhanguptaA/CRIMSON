import { useMotionValue, useSpring } from 'motion/react';
import { useEffect } from 'react';
import { pointerSpring } from '../core/animationTokens';
import { useAnimations } from '../core/motion.config';

export function pointerPosition(event) {
  const box = event.currentTarget.getBoundingClientRect();
  return {
    x: (event.clientX - box.left) / Math.max(1, box.width) - 0.5,
    y: (event.clientY - box.top) / Math.max(1, box.height) - 0.5,
  };
}

export function useMousePosition(strength = 12) {
  const enabled = useAnimations();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, pointerSpring);
  const y = useSpring(rawY, pointerSpring);

  useEffect(() => {
    if (enabled) return;
    rawX.jump(0);
    rawY.jump(0);
    x.jump(0);
    y.jump(0);
  }, [enabled, rawX, rawY, x, y]);

  return {
    x, y, enabled,
    move(event) {
      if (!enabled || event.pointerType !== 'mouse') return null;
      const position = pointerPosition(event);
      rawX.set(position.x * strength);
      rawY.set(position.y * strength);
      return position;
    },
    reset() {
      rawX.set(0);
      rawY.set(0);
    },
  };
}
