import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../core/gsap.config';
import { useAnimations } from '../core/motion.config';

export function PinnedSection({ children, distance = 260, className, triggerRef, onProgress }) {
  const root = useRef(null);
  const handler = useRef(onProgress);
  handler.current = onProgress;
  const enabled = useAnimations();
  useGSAP(() => {
    if (!enabled) return;
    const media = gsap.matchMedia();
    media.add('(min-width: 900px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: root.current, start: 'center center',
        end: () => '+=' + (typeof distance === 'function' ? distance() : distance),
        pin: true, invalidateOnRefresh: true,
        snap: { snapTo: 1 / 7, duration: { min: .1, max: .28 }, delay: .1 },
        onUpdate: self => handler.current?.(self.progress),
      });
      if (triggerRef) triggerRef.current = trigger;
      return () => { if (triggerRef) triggerRef.current = null; };
    });
    return () => media.revert();
  }, { scope: root, dependencies: [enabled, distance, triggerRef], revertOnUpdate: true });
  return <div ref={root} className={className}>{children}</div>;
}
