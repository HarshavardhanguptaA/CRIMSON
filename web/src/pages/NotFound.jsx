import { agents } from '../data/agents';
import { lionSymbol } from '../components/BrandArt';

export default function NotFound({ agentRoute }) {
  return <main id="main" className="workspace wrap not-found" tabIndex={-1}>
    <div className="lion-emblem"><img src={lionSymbol} alt="" width="180" height="180" /><div className="lion-reflection" /></div>
    <h1>{agentRoute ? 'That agent doesn’t exist.' : 'That page doesn’t exist.'}</h1>
    <a className="button primary" href="#/workspace">Back to workspace</a>
    <nav aria-label="Available agents">{agents.map(agent => <a key={agent.id} href={'#/agent/' + agent.id}>{agent.name}</a>)}</nav>
  </main>;
}
