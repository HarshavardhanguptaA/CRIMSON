import { useRef } from 'react';
import { gsap, useGSAP } from '../core/gsap.config';
import { timing } from '../core/animationTokens';
import { useAnimations } from '../core/motion.config';

export function ScrollReveal({ children, className, as: Element = 'div', ...props }) {
  const root = useRef(null);
  const enabled = useAnimations();
  useGSAP(() => {
    if (!enabled) return;
    gsap.from(root.current, {
      y: 23, scale: 0.985, clipPath: 'inset(0 0 14% 0 round 12px)',
      duration: timing.surface, ease: timing.ease, immediateRender: false,
      onComplete: () => gsap.set(root.current, { clearProps: 'clipPath,transform' }),
      scrollTrigger: { trigger: root.current, start: 'top bottom', once: true },
    });
  }, { scope: root, dependencies: [enabled], revertOnUpdate: true });

  return <Element className={className} ref={root} {...props}>{children}</Element>;
}
