import { useRef } from 'react';
import { gsap, useGSAP } from '../core/gsap.config';
import { useAnimations } from '../core/motion.config';

export function HorizontalScroll({ children, className }) {
  const root = useRef(null);
  const track = useRef(null);
  const enabled = useAnimations();
  useGSAP(() => {
    if (!enabled) return;
    const media = gsap.matchMedia();
    media.add('(min-width: 960px)', () => {
      const distance = () => Math.max(0, track.current.scrollWidth - root.current.clientWidth);
      if (!distance()) return;
      gsap.to(track.current, { x: () => -distance(), ease: 'none', scrollTrigger: {
        trigger: root.current, start: 'center center', end: () => '+=' + distance(), scrub: true,
        pin: true, invalidateOnRefresh: true,
      } });
    });
    return () => media.revert();
  }, { scope: root, dependencies: [enabled], revertOnUpdate: true });
  return <div ref={root} className={className}><div ref={track} className="horizontal-track">{children}</div></div>;
}
