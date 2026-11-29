import { createContext, useContext } from 'react';

export const AnimationContext = createContext(false);
export function useAnimations() {
  return useContext(AnimationContext);
}
