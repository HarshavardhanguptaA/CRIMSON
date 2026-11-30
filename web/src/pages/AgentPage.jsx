import { lazy, Suspense, useState } from 'react';
import { agents } from '../data/agents';
import { fieldDomains } from '../data/fieldNotes';
import { ChoiceTabs } from '../components/ChoiceTabs';
import { AgentSigil, StatusMark } from '../components/AgentSigil';
import { MaskReveal, ScrollProgress, responsiveSurface } from '../animations';
const Lab = lazy(() => import('../crimson/CodeFenceLab').then(module => ({ default: module.CodeFenceLab })));

export default function AgentPage({ agent }) {
  const [tab, setTab] = useState('overview');
  const index = agents.indexOf(agent);
  const previous = agents[(index + 7) % 8];
  const next = agents[(index + 1) % 8];
  const examples = fieldDomains.some(domain => domain.value === agent.id);
  const overview = <>
    <dl className="agent-facts"><div><dt>Planned input</dt><dd>{agent.input}</dd></div><div><dt>Planned report</dt><dd>{agent.report}</dd></div></dl>
    <ol className="integration-line" aria-label="Integration status">
      {['Scope defined', 'Engine', 'API', 'Workspace'].map((step, stage) => <li key={step} data-current={stage === (index === 0 ? 1 : 0) || undefined}>
        {step}{stage === 1 && index === 0 && <small>In development</small>}
      </li>)}
    </ol>
    <a className="feature-link" href={'#/incident/' + agent.id}>Where it fits in the illustrative incident</a>
  </>;
  return <main id="main" className="workspace wrap agent-page" tabIndex={-1}>
    <ScrollProgress />
    <a className="back-link" href="#/workspace">Workspace</a>
    <header className="agent-page-header">
      <div><p className="eyebrow">{agent.domain}</p><MaskReveal as="h1" immediate variant="chars">{agent.name}</MaskReveal>
        <p className="lead">{agent.scope}</p><StatusMark agent={agent} label /></div>
      <div className="glass lens page-sigil spotlight" {...responsiveSurface} style={{ viewTransitionName: 'agent-sigil-' + agent.id }}>
        <AgentSigil agent={agent} animate />
      </div>
    </header>
    {examples ? <ChoiceTabs label="Agent information" value={tab} onChange={setTab} className="page-tabs"
      options={[{ value: 'overview', label: 'Overview' }, { value: 'examples', label: 'Examples' }]}>
      {tab === 'overview' ? overview : <Suspense fallback={<p role="status">Loading examples</p>}><Lab agentId={agent.id} /></Suspense>}
    </ChoiceTabs> : overview}
    <nav className="agent-page-nav" aria-label="Other agents">
      <a className="button secondary" href={'#/agent/' + previous.id}>Previous · {previous.name}</a>
      <a className="button secondary" href={'#/agent/' + next.id}>Next · {next.name}</a>
    </nav>
  </main>;
}
