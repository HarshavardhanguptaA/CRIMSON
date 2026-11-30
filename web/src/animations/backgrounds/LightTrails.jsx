import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../core/gsap.config';
import { useAnimations } from '../core/motion.config';

export function LightTrails() {
  const scope = useRef(null);
  const enabled = useAnimations();

  useLayoutEffect(() => {
    const svg = scope.current;
    const main = svg.closest('main');
    function draw() {
      const origin = main.getBoundingClientRect();
      const mobile = origin.width < 600;
      const anchors = [...main.querySelectorAll('[data-thread-anchor]')];
      const ys = anchors.map(element => Math.round(element.getBoundingClientRect().bottom - origin.top));
      const footer = main.parentElement.querySelector('footer');
      const height = Math.round(footer ? footer.getBoundingClientRect().bottom - origin.top : main.offsetHeight);
      const gutter = mobile ? 8 : Math.max(10, (origin.width - 1280) / 2 - 20);
      const x = Math.round(origin.width - gutter);
      let path = 'M' + x + ' 0';
      let column = x;
      ys.forEach((y, index) => {
        const next = x + (mobile ? 0 : index % 2 ? -12 : 0);
        path += ' V' + (y - 14) + ' Q' + column + ' ' + y + ' ' + next + ' ' + (y + 14);
        column = next;
      });
      const end = footer?.querySelector('[data-thread-end]')?.getBoundingClientRect();
      const footerX = Math.round((end?.left || 0) - origin.left + (end?.width || 0) / 2);
      const footerY = end ? Math.round(end.bottom - origin.top + 5) : height;
      if (end && !mobile) {
        path += ' V' + (footerY - 14) + ' Q' + column + ' ' + footerY + ' ' + (column - 14) + ' ' + footerY + ' H' + footerX;
      } else {
        path += ' V' + height;
      }
      svg.style.height = height + 'px';
      svg.setAttribute('viewBox', '0 0 ' + origin.width + ' ' + height);
      svg.querySelectorAll('path').forEach(line => line.setAttribute('d', path));
      svg.querySelectorAll('circle').forEach((node, index) => {
        node.setAttribute('cx', x + (mobile ? 0 : index % 2 ? -12 : 0));
        node.setAttribute('cy', ys[index] || 0);
      });
    }
    const resize = new ResizeObserver(draw);
    resize.observe(main);
    if (main.parentElement) resize.observe(main.parentElement);
    ScrollTrigger.addEventListener('refresh', draw);
    draw();
    return () => {
      resize.disconnect();
      ScrollTrigger.removeEventListener('refresh', draw);
    };
  }, []);

  useGSAP(() => {
    if (!enabled) return;
    const stage = scope.current.closest('main');
    gsap.timeline({ scrollTrigger: { trigger: stage, start: 'top top', end: () => '+=' + Math.max(1, scope.current.closest('.site-experience').scrollHeight - innerHeight), scrub: .9 } })
      .fromTo('.journey-trace', { attr: { 'stroke-dashoffset': 1 } }, { attr: { 'stroke-dashoffset': 0 }, ease: 'none', duration: 1 }, 0)
      .from('.thread-node', { opacity: .2, stagger: .12, duration: .14 }, 0);
  }, { scope, dependencies: [enabled], revertOnUpdate: true });

  return <svg ref={scope} className="page-trails pride-thread" fill="none" aria-hidden="true">
    <path /><path className="journey-trace" pathLength="1" />
    {Array.from({ length: 7 }, (_, i) => <circle key={i} className="thread-node" r="2.5" />)}
  </svg>;
}
