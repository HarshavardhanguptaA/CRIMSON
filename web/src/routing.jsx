import { reducedMotion, scrollToPosition } from './animations';

const anchors = { '/agents': 'agents', '/codefence': 'agents', '/workflow': 'workflow', '/lab': 'lab', '/roadmap': 'roadmap' };
export const readRoute = () => window.location.hash.slice(1).split('?')[0] || '/';

export function sectionFor(route) {
  return route === '/incident' || route.startsWith('/incident/') ? 'incident' : anchors[route];
}

export function pageFor(route) {
  return route === '/' || sectionFor(route) ? '/' : route;
}

export function focusSection(id, smooth = true) {
  const section = document.getElementById(id);
  if (!section) return;
  section.focus({ preventScroll: true });
  const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
  const target = section.getBoundingClientRect().top + window.scrollY - margin;
  const animate = smooth && !reducedMotion() && !section.closest('[data-motion="paused"]');
  scrollToPosition(target, animate, () => {
    const drift = section.getBoundingClientRect().top - margin;
    if (Math.abs(drift) > 4) scrollToPosition(window.scrollY + drift, false);
  });
}

export function SectionLink({ section, children, ...props }) {
  const href = '#/' + section;
  return (
    <a {...props} href={href} onClick={event => {
      props.onClick?.(event);
      if (event.defaultPrevented || window.location.hash !== href || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      focusSection(sectionFor('/' + section) || section);
    }}>{children}</a>
  );
}
