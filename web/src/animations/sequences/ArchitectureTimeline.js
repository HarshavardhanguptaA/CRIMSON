import { gsap, useGSAP } from '../core/gsap.config';
import { useAnimations } from '../core/motion.config';

export function useArchitectureTimeline(scope) {
  const enabled = useAnimations();
  useGSAP(() => {
    if (!enabled) return;
    const paths = scope.current.querySelectorAll('.network-trace');
    gsap.fromTo(paths, { attr: { 'stroke-dashoffset': 1 } }, {
      attr: { 'stroke-dashoffset': 0 }, stagger: 0.1, duration: 0.58, ease: 'none',
      scrollTrigger: { trigger: scope.current, start: 'top 91%', end: 'center 50%', scrub: 0.6 },
    });
  }, { scope, dependencies: [enabled], revertOnUpdate: true });
}
