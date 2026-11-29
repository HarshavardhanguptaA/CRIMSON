import { motion, useTransform } from 'motion/react';
import { useMousePosition } from '../hooks/useMousePosition';

export function TiltCard({ children, ...props }) {
  const { x, y, move, reset } = useMousePosition(15);
  const rotateX = useTransform(y, value => -value);
  const lift = useTransform(x, [-8, 0, 8], [-3, 0, -3]);
  return (
    <motion.a {...props}
      onPointerMove={move} onPointerLeave={reset}
      style={{ rotateX, rotateY: x, y: lift, transformPerspective: 760 }}>
      {children}
    </motion.a>
  );
}
