import { agentIllustrations } from '../data/agents';

export function AgentSigil({ agent, animate = false, className = '' }) {
  return (
    <svg className={'agent-sigil ' + className} data-sigil={agent.id} data-draw={animate || undefined}
      viewBox="0 0 120 100" fill="none" aria-hidden="true">
      <path d={agentIllustrations[agent.id]} pathLength="1" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      {animate && <path className="sigil-accent" d="M10 50H110 M60 8V92" pathLength="1" stroke="currentColor" strokeWidth=".75" />}
    </svg>
  );
}

export function StatusMark({ agent, label = false }) {
  return <span className="status-mark">
    <i aria-hidden="true" data-development={agent.id === 'codefence' || undefined} />
    <span className={label ? undefined : 'visually-hidden'}>{agent.id === 'codefence' ? 'In development' : 'Planned'}</span>
  </span>;
}
