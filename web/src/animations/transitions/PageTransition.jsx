import { useEffect } from 'react';
import { flushSync } from 'react-dom';
import { reducedMotion } from '../hooks/useReducedMotion';

export function usePageTransition({ currentRoute, readRoute, pageFor, updateRoute, motionPaused }) {
  useEffect(() => {
    let transition;
    function update() {
      const next = readRoute();
      transition?.skipTransition();
      if (pageFor(currentRoute.current) !== pageFor(next) && document.startViewTransition
        && !motionPaused.current && !reducedMotion()) {
        transition = document.startViewTransition(() => flushSync(() => updateRoute(readRoute())));
        // A skipped transition may reject ready when a second navigation supersedes it.
        transition.ready.catch(() => {});
      } else {
        updateRoute(next);
      }
    }
    window.addEventListener('hashchange', update);
    return () => {
      transition?.skipTransition();
      window.removeEventListener('hashchange', update);
    };
  }, [currentRoute, readRoute, pageFor, updateRoute, motionPaused]);
}
