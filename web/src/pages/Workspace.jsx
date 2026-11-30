import { useState } from 'react';
import { agents, agentGroups } from '../data/agents';
import { Selection, SelectionOption } from '../components/Selection';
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
    <aside className="workspace-rail" aria-label="Agent shortcuts">
      <p className="eyebrow">Agent index</p>
      <nav aria-label="Agent pages">{agents.map(agent => <a key={agent.id} href={'#/agent/' + agent.id}>
        <AgentSigil agent={agent} />{agent.name}
      </a>)}</nav>
    </aside>
    <div className="workspace-body">
      <header><MaskReveal as="h1" immediate variant="chars">Workspace</MaskReveal>
        <p className="lead">Browse the eight security agents, their planned scope and the examples available today.</p></header>
      <label className="directory-search">Search agents<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Name or security scope" /></label>
      <Selection className="directory-filters" role="group" aria-label="Filter agents">
        {[['all', 'All agents'], ...agentGroups].map(([id, name]) => <SelectionOption key={id} type="button"
          active={group === id} aria-pressed={group === id} onClick={() => setGroup(id)}>{name}</SelectionOption>)}
      </Selection>
      <p className="visually-hidden" role="status">{entries.length} {entries.length === 1 ? 'agent' : 'agents'} shown</p>
      {entries.length > 0 ? <Directory entries={entries} /> : <div className="empty-state">
        <h2>No agents found</h2><p>Try another search term or clear the selected category.</p>
        <button className="feature-link" type="button" onClick={() => { setQuery(''); setGroup('all'); }}>Clear filters</button>
      </div>}
    </div>
  </main>;
}
