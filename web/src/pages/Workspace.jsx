import { useState } from 'react';
import { agents, agentGroups } from '../data/agents';
import { GlassOption, GlassSelection } from '../components/GlassSelection';
import { AgentSigil } from '../components/AgentSigil';
import { Directory } from '../components/Directory';
import { MaskReveal } from '../animations';

export default function Workspace() {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('all');
  const search = query.trim().toLowerCase();
  const entries = agents.filter(agent => (group === 'all' || agent.group === group)
    && (agent.name + ' ' + agent.domain + ' ' + agent.scope).toLowerCase().includes(search));

  return <main id="main" className="workspace wrap workspace-shell" tabIndex={-1}>
    <aside className="glass workspace-rail" aria-label="Agent shortcuts">
      {agents.map(agent => <a key={agent.id} href={'#/agent/' + agent.id}><AgentSigil agent={agent} />{agent.name}</a>)}
    </aside>
    <div className="workspace-body">
      <MaskReveal as="h1" immediate variant="chars">Workspace</MaskReveal>
      <p className="lead">Browse all eight security agents and their planned scope.</p>
      <nav className="workspace-chips" aria-label="Agent shortcuts">{agents.map(agent =>
        <a className="button secondary" key={agent.id} href={'#/agent/' + agent.id}>{agent.name}</a>)}</nav>
      <label className="directory-search">Search agents<input type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
      <GlassSelection className="directory-filters" role="group" aria-label="Filter agents">
        {[['all', 'All'], ...agentGroups].map(([id, name]) => <GlassOption key={id} type="button"
          active={group === id} aria-pressed={group === id} onClick={() => setGroup(id)}>{name}</GlassOption>)}
      </GlassSelection>
      {entries.length > 0 ? <Directory entries={entries} /> : <div className="glass empty-state" role="status">
        <p>No agents match these filters.</p>
        <button className="button secondary" type="button" onClick={() => { setQuery(''); setGroup('all'); }}>Clear filters</button>
      </div>}
    </div>
  </main>;
}
