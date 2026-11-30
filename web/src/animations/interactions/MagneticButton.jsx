import { motion } from 'motion/react';
import { useMousePosition } from '../hooks/useMousePosition';

export function MagneticButton({ as: Element = 'a', className = '', children, ...props }) {
  const { x, y, move, reset } = useMousePosition(12);
  return (
    <Element {...props} className={className + ' magnetic'} onPointerMove={move} onPointerLeave={reset}>
      <motion.span style={{ x, y }}>{children}</motion.span>
    </Element>
  );
}
