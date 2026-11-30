import { useRef } from 'react';
import { gsap, useGSAP } from '../core/gsap.config';
import { useAnimations } from '../core/motion.config';

export function ParallaxLayer({ children, className, distance = 100 }) {
  const layer = useRef(null);
  const enabled = useAnimations();
  useGSAP(() => {
    if (!enabled) return;
    const stage = layer.current.closest('main') || document.documentElement;
    gsap.fromTo(layer.current, { y: -distance / 2 }, {
      y: distance, ease: 'none',
      scrollTrigger: { trigger: stage, start: 'top top', end: 'bottom bottom', scrub: 0.8 },
    });
  }, { scope: layer, dependencies: [enabled, distance], revertOnUpdate: true });
  return <div className={className} ref={layer}>{children}</div>;
}
