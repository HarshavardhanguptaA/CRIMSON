import { gsap, useGSAP } from '../core/gsap.config';
import { useAnimations } from '../core/motion.config';
import { timing } from '../core/animationTokens';

export function useAgentTimeline(scope) {
  const enabled = useAnimations();
  useGSAP(() => {
    if (!enabled) return;
    gsap.from(scope.current.querySelectorAll(':scope > li'), {
      y: 32, scale: 0.97, clipPath: 'inset(0 0 18% 0 round 12px)',
      duration: timing.surface, immediateRender: false, stagger: 0.085, ease: timing.ease,
      scrollTrigger: { trigger: scope.current, start: 'top bottom', once: true },
    });
  }, { scope, dependencies: [enabled], revertOnUpdate: true });
}
