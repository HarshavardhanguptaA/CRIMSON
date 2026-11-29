import { CrimsonAurora } from './CrimsonAurora';
import { LightTrails } from './LightTrails';
import { SectionBlend } from './SectionBlend';

export function GlobalBackground() {
  return (
    <div className="global-backdrop" aria-hidden="true">
      <div className="ambient-viewport"><CrimsonAurora /><SectionBlend /></div>
      <LightTrails />
    </div>
  );
}
