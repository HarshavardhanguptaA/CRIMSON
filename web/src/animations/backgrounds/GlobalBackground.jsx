import { useEffect, useRef } from 'react';
import { useAnimations } from '../core/motion.config';
import { ScrollTrigger } from '../core/gsap.config';
import { CrimsonAurora } from './CrimsonAurora';
import { SectionBlend } from './SectionBlend';

export function GlobalBackground({ route }) {
  const scope = useRef(null);
  const enabled = useAnimations();

  useEffect(() => {
    const layer = scope.current;
    const site = layer.parentElement;
    let zones = [];
    let frame;
    function draw() {
      frame = undefined;
      const sample = scrollY + innerHeight * .42;
      const nextIndex = zones.findIndex(zone => zone.at > sample);
      const after = zones[nextIndex] || zones.at(-1);
      const before = zones[nextIndex - 1] || (nextIndex === -1 ? after : zones[0]);
      const blend = after && before && after.at !== before.at
        ? Math.max(0, Math.min(1, (sample - before.at) / (after.at - before.at))) : 0;
      const home = route === '/' ? [72, 34, 1] : [55, 32, .45];
      const light = route === '/' && before && after && enabled
        ? before.light.map((value, i) => value + (after.light[i] - value) * blend) : home;
      layer.style.setProperty('--ambient-x', (light[0] - 50) + 'vw');
      layer.style.setProperty('--ambient-y', (light[1] - 50) + 'vh');
      layer.style.setProperty('--ambient-strength', light[2]);
      layer.style.setProperty('--ambient-scroll', route === '/' && enabled ? scrollY + 'px' : '0px');
    }
    function schedule() { frame ??= requestAnimationFrame(draw); }
    function measure() {
      zones = [...site.querySelectorAll('[data-light]')].map(element => {
        const bounds = element.getBoundingClientRect();
        return { at: scrollY + bounds.top + bounds.height * .24, light: element.dataset.light.split(' ').map(Number) };
      });
      schedule();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(site);
    measure();
    ScrollTrigger.addEventListener('refresh', measure);
    if (enabled) window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      observer.disconnect();
      ScrollTrigger.removeEventListener('refresh', measure);
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
    };
  }, [enabled, route]);

  return <div ref={scope} className="global-backdrop" aria-hidden="true">
    <div className="ambient-viewport">
      <CrimsonAurora />
      <div className="ambient-light-position"><div className="hero-ambient" /></div>
      <div className="ambient-fill" /><div className="ambient-rim" />
      <SectionBlend />
    </div>
  </div>;
}
