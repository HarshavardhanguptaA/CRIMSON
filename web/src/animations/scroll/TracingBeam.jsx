import { useId, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useAnimations } from '../core/motion.config';

// Aceternity UI Tracing Beam: a scroll-driven gradient along an SVG path.
export function TracingBeam({ children }) {
  const root = useRef(null);
  const gradient = useId();
  const enabled = useAnimations();
  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end center'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 165, damping: 35 });
  const y1 = useTransform(smooth, [0, 1], ['-40%', '74%']);
  const y2 = useTransform(smooth, [0, 1], ['0%', '114%']);

  return (
    <div ref={root} className="tracing-beam">
      <svg viewBox="0 0 30 260" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <defs>
          <motion.linearGradient id={gradient} gradientUnits="objectBoundingBox" x1="0%" x2="0%"
            y1={enabled ? y1 : '0%'} y2={enabled ? y2 : '100%'}>
            <stop offset="0" stopColor="var(--primary)" stopOpacity="0" />
            <stop offset=".52" stopColor="var(--accent)" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
          </motion.linearGradient>
        </defs>
        <path d="M5 0v67l16 25v69L5 184v76" />
        <path className="beam-trace" d="M5 0v67l16 25v69L5 184v76" stroke={'url(#' + gradient + ')'} />
      </svg>
      {children}
    </div>
  );
}
