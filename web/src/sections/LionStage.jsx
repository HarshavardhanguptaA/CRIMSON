import { AsciiScene } from '../animations';
import { lionSources, lionSymbol } from '../components/BrandArt';

export function LionStage({ paused }) {
  return (
    <div className="lion-stage" aria-hidden="true">
      <div className="stage-orbits"><i /><i /><i /></div>
      <AsciiScene paused={paused} />
      <svg className="stage-circuits" viewBox="0 0 640 550" fill="none" preserveAspectRatio="none">
        <path d="M4 107h125l43 43h85M635 94H518l-54 54h-53M635 354h-78l-52-52h-58M6 342h86l49-49h59M120 510v-72l82-82h44m265 154v-76l-68-68h-37" />
        <path className="circuit-current" pathLength="100" d="M4 107h125l43 43h85M635 94H518l-54 54h-53M635 354h-78l-52-52h-58M6 342h86l49-49h59M120 510v-72l82-82h44m265 154v-76l-68-68h-37" />
        <path className="circuit-plate" d="M3 477 111 408h412l114 69H3Z M3 477v57h634v-57M111 408v40m412-40v40M38 511h564" />
        <path className="circuit-plate plate-current" pathLength="100" d="M3 477 111 408h412l114 69H3Z" />
        <g className="circuit-ports">
          <circle cx="129" cy="107" r="3" /><circle cx="518" cy="94" r="3" />
          <circle cx="92" cy="342" r="3" /><circle cx="557" cy="354" r="3" />
          <circle cx="120" cy="510" r="3" /><circle cx="511" cy="510" r="3" />
        </g>
      </svg>
      <div className="lion-position">
        <div className="lion-emblem">
          <picture><source type="image/webp" srcSet={lionSources} sizes="(max-width: 599px) 65vw, 420px" /><img src={lionSymbol} alt="" width="832" height="832" fetchPriority="high" /></picture>
          <div className="lion-reflection" />
        </div>
      </div>
    </div>
  );
}

