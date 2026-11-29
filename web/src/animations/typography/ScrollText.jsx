import { motion, useTransform } from 'motion/react';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { useAnimations } from '../core/motion.config';

export function ScrollText({ children }) {
  const { velocity } = useScrollProgress();
  const enabled = useAnimations();
  const skewX = useTransform(velocity, [-1800, 0, 1800], [4, 0, -4]);
  return <motion.div className="scroll-text" style={{ skewX: enabled ? skewX : 0 }}>{children}</motion.div>;
}
