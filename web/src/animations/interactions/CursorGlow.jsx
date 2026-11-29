import { motion, useTransform } from 'motion/react';
import { useMousePosition } from '../hooks/useMousePosition';

export function CursorGlow({ children }) {
  const { x, y, move, reset } = useMousePosition(4);
  const rotateX = useTransform(y, value => -value);
  return <motion.div className="cursor-type" onPointerMove={move} onPointerLeave={reset}
    style={{ rotateX, rotateY: x, transformPerspective: 640 }}>{children}</motion.div>;
}
