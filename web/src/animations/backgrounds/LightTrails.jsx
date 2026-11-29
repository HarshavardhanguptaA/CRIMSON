import { useRef } from 'react';
import { gsap, useGSAP } from '../core/gsap.config';
import { useAnimations } from '../core/motion.config';

const first = 'M663 0C805 263 909 469 785 742S88 1124 165 1600 924 1970 734 2369 131 2720 346 3075 844 3395 631 3600';
const second = 'M686 0C820 250 949 450 814 757S134 1149 189 1600 925 1952 766 2399 162 2731 366 3091 883 3412 659 3600';

export function LightTrails() {
  const scope = useRef(null);
  const enabled = useAnimations();
  useGSAP(() => {
    if (!enabled) return;
    const stage = scope.current.closest('main');
    gsap.fromTo('.journey-trace', { attr: { 'stroke-dashoffset': 1 } }, {
      attr: { 'stroke-dashoffset': 0 }, ease: 'none',
      scrollTrigger: { trigger: stage, start: 'top top', end: 'bottom bottom', scrub: 0.9 },
    });
  }, { scope, dependencies: [enabled], revertOnUpdate: true });

  return (
    <svg ref={scope} className="page-trails" viewBox="0 0 1000 3600" preserveAspectRatio="none" fill="none">
      <path d={first} /><path d={second} />
      <path className="journey-trace" d={first} pathLength="1" />
    </svg>
  );
}
