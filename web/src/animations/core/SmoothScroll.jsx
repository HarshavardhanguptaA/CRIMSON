import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger } from './gsap.config';
import { useAnimations } from './motion.config';

let activeScroll;

export function scrollToPosition(target, smooth = true) {
  const margin = typeof target === 'number' ? 0 : Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  if (activeScroll) {
    activeScroll.scrollTo(target, { offset: -margin, immediate: !smooth });
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: smooth ? 'smooth' : 'instant' });
  } else {
    target.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant' });
  }
}

export function SmoothScroll() {
  const enabled = useAnimations();
  useEffect(() => {
    if (!enabled) return;
    const lenis = new Lenis({ autoRaf: false, anchors: false, lerp: 0.13, syncTouch: false });
    activeScroll = lenis;
    const tick = seconds => lenis.raf(seconds * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      if (activeScroll === lenis) activeScroll = undefined;
    };
  }, [enabled]);

  return null;
}
