import { GlassReflection } from './GlassReflection';
import { TiltCard } from './TiltCard';

export function SpotlightCard({ children, ...props }) {
  return <TiltCard {...props}><GlassReflection />{children}</TiltCard>;
}
