import { ScrollReveal } from '../scroll/ScrollReveal';
import { CurtainReveal } from './CurtainReveal';

export function SectionTransition({ children }) {
  return <ScrollReveal className="section-transition"><CurtainReveal />{children}</ScrollReveal>;
}
