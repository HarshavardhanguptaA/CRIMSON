import { motion, useTransform } from 'motion/react';
import { useMousePosition } from '../hooks/useMousePosition';

export function TiltCard({ as = 'a', children, onPointerMove, onPointerLeave, ...props }) {
  const Surface = motion[as];
  const { x, y, move, reset } = useMousePosition(8);
  const rotateX = useTransform(y, value => -value);
  const lift = useTransform(x, [-8, 0, 8], [-3, 0, -3]);
  return (
    <Surface {...props}
      onPointerMove={event => { move(event); onPointerMove?.(event); }}
      onPointerLeave={event => { reset(); onPointerLeave?.(event); }}
      style={{ rotateX, rotateY: x, y: lift, transformPerspective: 760 }}>
      {children}
    </Surface>
  );
}
