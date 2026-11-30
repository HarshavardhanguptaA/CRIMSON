import { agents } from '../data/agents';
import { lionSymbol } from '../components/BrandArt';
import { MagneticButton } from '../animations';

export default function NotFound({ agentRoute }) {
  return <main id="main" className="workspace wrap not-found" tabIndex={-1}>
    <header>
      <p className="eyebrow">404</p>
      <h1>{agentRoute ? 'That agent doesn’t exist.' : 'That page doesn’t exist.'}</h1>
      <p className="lead">Choose a known agent or return to the directory.</p>
      <MagneticButton className="button primary" href="#/workspace">Back to workspace</MagneticButton>
    </header>
    <div className="lion-emblem" aria-hidden="true"><img src={lionSymbol} alt="" width="180" height="180" /><div className="lion-reflection" /></div>
    <nav aria-label="Available agents">{agents.map(agent => <a key={agent.id} className="feature-link" href={'#/agent/' + agent.id}>{agent.name}</a>)}</nav>
  </main>;
}
