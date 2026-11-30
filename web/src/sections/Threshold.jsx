import { useRef } from 'react';
import { MagneticButton, MaskReveal, SectionTransition } from '../animations';
import { gsap, useGSAP } from '../animations/core/gsap.config';
import { useAnimations } from '../animations/core/motion.config';
import { TiltCard } from '../animations/interactions/TiltCard';
import { Directory } from '../components/Directory';
import { agents } from '../data/agents';

export default function Threshold() {
  const root = useRef(null);
  const enabled = useAnimations();
  useGSAP(() => {
    if (!enabled) return;
    gsap.from('.workspace-window', { rotateX: 14, transformPerspective: 1100, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top 90%', end: 'center 55%', scrub: .6 } });
  }, { scope: root, dependencies: [enabled], revertOnUpdate: true });
  return <section className="section wrap threshold" ref={root} data-light="54 60 .4" data-thread-anchor>
    <MaskReveal variant="words">Step inside.</MaskReveal>
    <p className="lead">Browse every agent, its planned inputs and the examples available today.</p>
    <MagneticButton className="button primary" href="#/workspace">Open workspace</MagneticButton>
    <SectionTransition><div className="workspace-window" inert><TiltCard as="div" className="threshold-frame"><Directory entries={agents} preview /></TiltCard></div></SectionTransition>
  </section>;
}
