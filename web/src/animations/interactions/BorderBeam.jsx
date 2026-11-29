import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { useAnimations } from '../core/motion.config';

// Adapted from Magic UI Border Beam: a masked gradient on a rect() offset path.
export function BorderBeam({ phase = 0 }) {
  const ref = useRef(null);
  const visible = useInView(ref);
  const enabled = useAnimations();
  return (
    <span ref={ref} className="border-beam" aria-hidden="true">
      {visible && enabled && <motion.span
        className="border-beam-light"
        initial={{ offsetDistance: '0%' }}
        animate={{ offsetDistance: '100%' }}
        transition={{ repeat: Infinity, ease: 'linear', duration: 8, delay: -8 * phase }}
      />}
    </span>
  );
}
