import { gsap, ScrollTrigger, useGSAP } from '../core/gsap.config';
import { useAnimations } from '../core/motion.config';
import { timing } from '../core/animationTokens';
import { splitText } from '../typography/SplitText';
import { fallingWords } from '../typography/FallingText';
import { useTypographyReady } from '../hooks/useTypographyReady';

export function useHeroTimeline(scope) {
  const enabled = useAnimations();
  const fontsReady = useTypographyReady();
  useGSAP(() => {
    if (!enabled || !fontsReady || !scope.current) return;
    const splits = [...scope.current.querySelectorAll('[data-hero-line]')].map(line =>
      splitText(line, 'words', { aria: 'none' })
    );
    const timeline = gsap.timeline({ defaults: { ease: timing.ease } });
    timeline
      .from('.hero-kicker', { y: 13, clipPath: 'inset(100% 0 0 0)', duration: 0.52 }, 0)
      .from(splits[0]?.words || [], { ...fallingWords, duration: 0.86, ease: timing.drop }, 0.12)
      .from(splits[1]?.words || [], { ...fallingWords, duration: .86, ease: timing.drop }, .3)
      .from('.hero-nodes button', { scale: .8, opacity: 0, duration: .46, stagger: .045, clearProps: 'scale,opacity' }, .58)
      .from('.lion-stage', { x: 32, scale: 0.92, clipPath: 'inset(0 0 0 18%)', duration: 1.14, clearProps: 'clipPath,transform' }, 0.05)
      .from('[data-hero-copy]', { y: 18, opacity: 0, filter: 'blur(3px)', duration: 0.48, clearProps: 'filter,opacity,transform' }, 0.54)
      .from('.hero-copy .actions > *', { y: 18, clipPath: 'inset(0 0 100% 0)', duration: 0.48, stagger: timing.stagger }, 0.68)
      .from('.hero-preview', { x: 22, scale: 0.97, clipPath: 'inset(0 0 100% 0 round 12px)', duration: 0.82, clearProps: 'clipPath,transform' }, 0.38)
      .from('.hero-proof li', { y: 12, opacity: 0, duration: 0.36, stagger: timing.stagger, clearProps: 'opacity,transform' }, 0.88);
    const refresh = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(refresh);
      splits.forEach(split => split.revert());
    };
  }, { scope, dependencies: [enabled, fontsReady], revertOnUpdate: true });
}
