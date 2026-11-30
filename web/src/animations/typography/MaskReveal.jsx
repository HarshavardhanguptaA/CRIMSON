import { useRef } from 'react';
import { gsap, useGSAP } from '../core/gsap.config';
import { timing } from '../core/animationTokens';
import { useAnimations } from '../core/motion.config';
import { splitText } from './SplitText';
import { FallingText, fallingWords } from './FallingText';
import { useTypographyReady } from '../hooks/useTypographyReady';

export function MaskReveal({ children, id, as: Heading = 'h2', immediate = false, variant = 'lines' }) {
  const target = useRef(null);
  const enabled = useAnimations();
  const fontsReady = useTypographyReady();
  useGSAP(() => {
    if (!enabled || !fontsReady) return;
    delete target.current.dataset.revealed;
    const type = variant === 'chars' ? 'chars,words' : variant;
    const split = splitText(target.current, type, {
      autoSplit: variant === 'lines',
      onSplit(instance) {
        const options = variant === 'chars'
          ? { yPercent: 112, rotationX: -42, stagger: { each: .022, amount: .36 }, ease: timing.ease }
          : variant === 'words'
            ? { ...fallingWords, ease: timing.drop }
            : { yPercent: 104, skewY: 4, stagger: 0.11, ease: timing.ease };
        return gsap.from(instance[variant], {
          ...options,
          duration: timing.text,
          immediateRender: immediate,
          onComplete: () => { if (target.current) target.current.dataset.revealed = ''; },
          scrollTrigger: immediate ? undefined : { trigger: target.current, start: 'top bottom', once: true },
        });
      },
    });
    return () => split.revert();
  }, { scope: target, dependencies: [enabled, fontsReady, variant, children, immediate], revertOnUpdate: true });

  return <Heading id={id} className="section-title" data-kinetic={variant}><FallingText ref={target}>{children}</FallingText></Heading>;
}
