import { useEffect, useRef } from 'react';
import { useAnimations } from '../core/motion.config';

const alphabet = '01/+=[]<>';

// Adapted from React Bits Decrypted Text: sequential character resolution with stable accessible copy.
export function DecryptedText({ children, className }) {
  const ref = useRef(null);
  const enabled = useAnimations();
  useEffect(() => {
    if (!enabled) return;
    const label = ref.current;
    const letters = Array.from(children);
    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let frame = 0;
      timer = window.setInterval(() => {
        const resolved = Math.floor(frame / 1.5);
        if (resolved >= letters.length) {
          label.textContent = children;
          window.clearInterval(timer);
          return;
        }
        label.textContent = letters.map((letter, index) =>
          index < resolved || /\s/.test(letter) ? letter : alphabet[(frame + index * 3) % alphabet.length]
        ).join('');
        frame++;
      }, 29);
    }, { threshold: 0.2 });
    observer.observe(label);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      label.textContent = children;
    };
  }, [children, enabled]);

  return <span className={className}><span className="visually-hidden">{children}</span><span aria-hidden="true" ref={ref}>{children}</span></span>;
}
