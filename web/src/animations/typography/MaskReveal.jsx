import { useRef } from 'react';
import { gsap, useGSAP } from '../core/gsap.config';
import { timing } from '../core/animationTokens';
import { useAnimations } from '../core/motion.config';
import { splitText } from './SplitText';
import { FallingText, fallingWords } from './FallingText';
import { useTypographyReady } from '../hooks/useTypographyReady';

export function MaskReveal({ children, id, variant = 'lines' }) {
  const target = useRef(null);
  const enabled = useAnimations();
  const fontsReady = useTypographyReady();
  useGSAP(() => {
    if (!enabled || !fontsReady) return;
    const type = variant === 'chars' ? 'chars,words' : variant;
    const split = splitText(target.current, type, {
      autoSplit: variant === 'lines',
      onSplit(instance) {
        const options = variant === 'chars'
          ? { yPercent: 112, rotationX: -42, stagger: 0.022, ease: timing.ease }
          : variant === 'words'
            ? { ...fallingWords, ease: timing.drop }
            : { yPercent: 104, skewY: 4, stagger: 0.11, ease: timing.ease };
        return gsap.from(instance[variant], {
          ...options,
          duration: timing.text,
          scrollTrigger: { trigger: target.current, start: 'top 87%', once: true },
        });
      },
    });
    return () => split.revert();
  }, { scope: target, dependencies: [enabled, fontsReady, variant, children], revertOnUpdate: true });

  return <h2 id={id} className="section-title" data-kinetic={variant}><FallingText ref={target}>{children}</FallingText></h2>;
}
