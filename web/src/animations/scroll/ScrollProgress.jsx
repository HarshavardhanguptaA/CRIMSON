import { motion } from 'motion/react';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { useAnimations } from '../core/motion.config';

function ProgressLine() {
  const { progress } = useScrollProgress();
  return <motion.div aria-hidden="true" className="reading-progress" style={{ scaleX: progress }} />;
}

export function ScrollProgress() {
  return useAnimations() ? <ProgressLine /> : null;
}
