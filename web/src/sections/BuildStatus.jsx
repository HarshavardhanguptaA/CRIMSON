import { MaskReveal, ScrollText } from '../animations';

const phases = [
  ['Now', 'The platform frontend, agent directory and educational examples.'],
  ['Next', 'Build the CodeFence engine, then connect its API to the workspace.'],
  ['Later', 'The other seven engines. Their order and dates are still open.'],
];

export default function BuildStatus() {
  return <section id="roadmap" className="section wrap roadmap" tabIndex={-1} data-light="80 70 .55" data-thread-anchor>
    <MaskReveal>Where the build stands.</MaskReveal>
    <ol className="build-phases">{phases.map(([name, detail]) => <li key={name}>
      <ScrollText><strong>{name}</strong></ScrollText><p className="lead">{detail}</p>
    </li>)}</ol>
  </section>;
}
