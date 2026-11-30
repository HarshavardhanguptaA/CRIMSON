import { useEffect } from 'react';

export function useAnimationVisibility(ref) {
  useEffect(() => {
    const element = ref.current;
    let visible = false;
    const update = () => { element.dataset.motionVisibility = visible && !document.hidden ? 'visible' : 'paused'; };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener('visibilitychange', update);
    update();
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      delete element.dataset.motionVisibility;
    };
  }, [ref]);
}
