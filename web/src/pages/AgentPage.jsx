import { lazy, Suspense, useState } from 'react';
import { agents } from '../data/agents';
import { fieldDomains } from '../data/fieldNotes';
import { ChoiceTabs } from '../components/ChoiceTabs';
import { AgentSigil, StatusMark } from '../components/AgentSigil';
import { Icon } from '../components/BrandArt';
import { GlassReflection } from '../animations/interactions/GlassReflection';
import { MaskReveal, ScrollProgress, responsiveSurface } from '../animations';

const Lab = lazy(() => import('../crimson/CodeFenceLab').then(module => ({ default: module.CodeFenceLab })));
const tabs = [{ value: 'overview', label: 'Overview' }, { value: 'examples', label: 'Examples' }];
const stages = ['Scope defined', 'Engine', 'API', 'Workspace'];

export default function AgentPage({ agent }) {
  const [tab, setTab] = useState('overview');
  const index = agents.indexOf(agent);
  const previous = agents[(index + agents.length - 1) % agents.length];
  const next = agents[(index + 1) % agents.length];
  const examples = fieldDomains.some(domain => domain.value === agent.id);
  const overview = <>
    <dl className="agent-facts"><div><dt>Planned input</dt><dd>{agent.input}</dd></div><div><dt>Planned report</dt><dd>{agent.report}</dd></div></dl>
    <section className="integration" aria-labelledby="integration-heading">
      <h2 id="integration-heading">Integration status</h2>
      <ol className="integration-line">
        {stages.map((step, stage) => <li key={step} aria-current={stage === (index === 0 ? 1 : 0) ? 'step' : undefined}>
          {step}{stage === 1 && index === 0 && <small>In development</small>}
        </li>)}
      </ol>
    </section>
    <a className="feature-link" href={'#/incident/' + agent.id}>See its place in the example incident <Icon name="chevron" /></a>
  </>;

  return <main id="main" className="workspace wrap agent-page" tabIndex={-1}>
    <ScrollProgress />
    <a className="feature-link back-link" href="#/workspace"><Icon name="chevron" /> Workspace</a>
    <header className="agent-page-header">
      <div><p className="eyebrow">{agent.domain}</p><MaskReveal as="h1" immediate variant="chars">{agent.name}</MaskReveal>
        <p className="lead">{agent.scope}</p><StatusMark agent={agent} label /></div>
      <div className="page-sigil" {...responsiveSurface} style={{ viewTransitionName: 'agent-sigil-' + agent.id }}>
        <GlassReflection /><AgentSigil agent={agent} animate />
      </div>
    </header>
    {examples ? <ChoiceTabs label="Agent information" value={tab} onChange={setTab} className="page-tabs" options={tabs}>
      {tab === 'overview' ? overview : <Suspense fallback={<p role="status">Loading examples</p>}><Lab agentId={agent.id} /></Suspense>}
    </ChoiceTabs> : overview}
    <nav className="agent-page-nav" aria-label="Other agents">
      <a href={'#/agent/' + previous.id}><Icon name="chevron" /><span><small>Previous agent</small>{previous.name}</span></a>
      <a href={'#/agent/' + next.id}><span><small>Next agent</small>{next.name}</span><Icon name="chevron" /></a>
    </nav>
  </main>;
}
