import { MaskReveal, ScrollReveal, ScrollText } from '../animations';

const phases = [
  { name: 'Now', title: 'The platform preview', detail: 'The site, agent directory and educational examples are available to explore.' },
  { name: 'Next', title: 'Build the CodeFence engine', detail: 'Develop the Solidity review engine, then connect its API to the workspace.' },
  { name: 'Later', title: 'The remaining seven engines', detail: 'Their scopes are defined. Implementation order and dates are open.' },
];

export default function BuildStatus() {
  return <section id="roadmap" className="section wrap roadmap" tabIndex={-1} data-light="72 70 .2" data-thread-anchor>
    <header><p className="eyebrow">Roadmap</p><MaskReveal>Where the build stands.</MaskReveal></header>
    <ol className="build-phases">{phases.map(({ name, title, detail }) => <li key={name}>
      <ScrollText><span className="phase-label">{name}</span></ScrollText>
      <ScrollReveal><h3>{title}</h3><p>{detail}</p></ScrollReveal>
    </li>)}</ol>
  </section>;
}
