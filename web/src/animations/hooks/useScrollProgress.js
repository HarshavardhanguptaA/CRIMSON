import { useScroll, useSpring, useVelocity } from 'motion/react';

export function useScrollProgress() {
  const { scrollY, scrollYProgress } = useScroll();
  const speed = useVelocity(scrollY);
  const velocity = useSpring(speed, { stiffness: 130, damping: 29 });
  return { progress: scrollYProgress, velocity };
}
