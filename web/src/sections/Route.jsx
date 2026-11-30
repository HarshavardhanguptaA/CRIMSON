import { useAnimationVisibility } from '../animations/hooks/useAnimationVisibility';
import { useLayoutEffect, useRef, useState } from 'react';
import { MaskReveal, ScrollReveal, TracingBeam, useArchitectureTimeline } from '../animations';
import { agents } from '../data/agents';
import { AgentSigil } from '../components/AgentSigil';
import { Icon, lionIcon } from '../components/BrandArt';

const fields = ['Source agent', 'Input reference', 'Location', 'Severity', 'Evidence', 'Proposed change'];

export default function Route() {
  const scope = useRef(null);
  const map = useRef(null);
  const [paths, setPaths] = useState(() => agents.map(() => ''));
  const [active, setActive] = useState(null);
  useAnimationVisibility(scope);
  useArchitectureTimeline(scope);

  useLayoutEffect(() => {
    const host = map.current;
    const gateway = host.querySelector('.route-gateway');
    const links = [...host.querySelectorAll('.network-agents > a')];
    const layout = () => {
      const origin = host.getBoundingClientRect();
      const source = gateway.getBoundingClientRect();
      const x = source.left + source.width / 2 - origin.left;
      const y = source.bottom - origin.top;
      const next = links.map((link, i) => {
        const node = link.getBoundingClientRect();
        const endX = node.left + node.width / 2 - origin.left;
        const endY = node.top - origin.top;
        const turn = y + 14 + i % 4 * 6;
        const lowerRow = endY - y > 100;
        const elbow = lowerRow ? Math.max(4, node.left - origin.left + 2) : endX;
        return 'M' + x + ' ' + y + 'V' + turn + 'H' + elbow + 'V' + endY + 'H' + endX;
      });
      setPaths(current => current.every((path, index) => path === next[index]) ? current : next);
    };
    const observer = new ResizeObserver(layout);
    observer.observe(host);
    layout();
    return () => observer.disconnect();
  }, []);

  return <section id="workflow" className="section wrap route-section" ref={scope} tabIndex={-1} data-light="52 33 .4" data-thread-anchor>
    <header><p className="eyebrow">Planned architecture · not yet connected</p><MaskReveal>How a finding would travel.</MaskReveal></header>
    <div className="route-map" ref={map}>
      <span className="network-node">Input</span>
      <span className="route-stem" aria-hidden="true" />
      <div className="route-gateway network-node"><img src={lionIcon} width="32" height="32" alt="" /><strong>CRIMSON gateway</strong></div>
      <svg className="network-branches" aria-hidden="true" fill="none">
        {paths.map((path, index) => <g key={agents[index].id} data-active={active === agents[index].id || undefined}>
          <path d={path} /><path d={path} pathLength="1" className="network-trace" />
          <path d={path} pathLength="100" className="branch-signal" />
        </g>)}
      </svg>
      <div className="network-agents">{agents.map(agent => <a className="network-node" key={agent.id} onPointerEnter={() => setActive(agent.id)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(agent.id)} onBlur={() => setActive(null)}
        href={'#/agent/' + agent.id}><AgentSigil agent={agent} />{agent.name}</a>)}</div>
    </div>
    <span className="route-stem" aria-hidden="true" />
    <TracingBeam>
      <ScrollReveal className="finding-record">
        <p className="eyebrow">Draft record structure · no data</p>
        <h3>Finding record</h3>
        <dl>{fields.map(field => <div key={field}><dt>{field}</dt><dd aria-hidden="true">—</dd></div>)}</dl>
      </ScrollReveal>
    </TracingBeam>
    <span className="route-stem" aria-hidden="true" />
    <a className="network-node" href="#/workspace">Workspace <Icon className="architecture-arrow" name="chevron" /></a>
  </section>;
}
