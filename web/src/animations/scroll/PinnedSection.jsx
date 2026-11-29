import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../core/gsap.config';
import { useAnimations } from '../core/motion.config';

export function PinnedSection({ children, distance = 260, className }) {
  const root = useRef(null);
  const enabled = useAnimations();
  useGSAP(() => {
    if (!enabled) return;
    const media = gsap.matchMedia();
    media.add('(min-width: 960px)', () => {
      ScrollTrigger.create({
        trigger: root.current, start: 'center center', end: '+=' + distance, pin: true,
        invalidateOnRefresh: true,
      });
    });
    return () => media.revert();
  }, { scope: root, dependencies: [enabled, distance], revertOnUpdate: true });
  return <div ref={root} className={className}>{children}</div>;
}
