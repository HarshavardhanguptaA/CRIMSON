import { GlassReflection } from '../animations/interactions/GlassReflection';
import { useAnimationVisibility } from '../animations/hooks/useAnimationVisibility';
import { useEffect, useRef, useState } from 'react';
import { BorderBeam, MagicBento, MaskReveal, SpotlightCard, responsiveSurface } from '../animations';
import { AgentSigil, StatusMark } from '../components/AgentSigil';
import { Icon } from '../components/BrandArt';
import { agents } from '../data/agents';

function AgentLens({ agent, selected, mobile = false }) {
  return <SpotlightCard as="article" className="roster-lens glass spotlight" {...responsiveSurface}>
    {selected && <BorderBeam />}
    <div className="roster-emblem" style={!mobile && selected ? { viewTransitionName: 'agent-sigil-' + agent.id } : undefined}>
      <AgentSigil agent={agent} animate={selected} className="agent-art" />
    </div>
    {selected ? <MaskReveal as="h3" variant="chars" immediate>{agent.name}</MaskReveal> : <h3>{agent.name}</h3>}
    <p className="eyebrow">{agent.domain}</p>
    <p>{agent.scope}</p>
    <dl className="agent-facts">
      <div><dt>Planned input</dt><dd>{agent.input}</dd></div>
      <div><dt>Planned report</dt><dd>{agent.report}</dd></div>
    </dl>
    <a className="feature-link" href={'#/agent/' + agent.id}>Open agent page <Icon name="chevron" /></a>
  </SpotlightCard>;
}

export default function Roster({ route }) {
  const [selected, setSelected] = useState(0);
  const carousel = useRef(null);
  const scope = useRef(null);
  useAnimationVisibility(scope);
  useEffect(() => {
    if (route === '/codefence') {
      setSelected(0);
      if (carousel.current) carousel.current.scrollLeft = 0;
    }
  }, [route]);

  function select(index, scroll = false) {
    setSelected(index);
    if (!scroll) return;
    const target = carousel.current.children[index];
    carousel.current.scrollTo({ left: target.offsetLeft, behavior: 'instant' });
  }

  function keyboard(event, index, scroll = false) {
    const offsets = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (!(event.key in offsets) && !['Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? 7 : (index + offsets[event.key] + 8) % 8;
    select(next, scroll);
    const options = [...event.currentTarget.closest('[data-roster-options]').querySelectorAll('button')];
    options[next].focus({ preventScroll: true });
  }

  return <section ref={scope} className="section wrap roster" id="agents" tabIndex={-1} data-light="70 50 .85" data-thread-anchor>
    <MaskReveal>Meet the eight.</MaskReveal>
    <p className="lead">CodeFence is in development. The other seven are planned.</p>
    <p className="status-legend"><StatusMark agent={agents[0]} label /><StatusMark agent={agents[1]} label /></p>
    <div className="roster-desktop">
      <div data-roster-options>
        <MagicBento>
          {agents.map((agent, index) => <li key={agent.id}>
            <button className="agent-tile roster-row" type="button" aria-pressed={index === selected}
              onFocus={() => select(index)} onClick={() => select(index)}
              onPointerEnter={event => { if (event.pointerType === 'mouse') select(index); }}
              onKeyDown={event => keyboard(event, index)}>
              <GlassReflection /><AgentSigil agent={agent} /><span>{agent.name}</span><StatusMark agent={agent} />
            </button>
          </li>)}
        </MagicBento>
      </div>
      <div className="sticky-lens"><AgentLens key={agents[selected].id} agent={agents[selected]} selected /></div>
    </div>
    <div className="roster-phone">
      <div className="roster-chips" data-roster-options aria-label="Choose an agent">
        {agents.map((agent, index) => <button className="button secondary" key={agent.id} type="button"
          aria-pressed={index === selected} onClick={() => select(index, true)}
          onKeyDown={event => keyboard(event, index, true)}>{agent.name}</button>)}
      </div>
      <div className="roster-carousel" ref={carousel} role="region" aria-label="Agent lenses" tabIndex={0} onScroll={() => {
        const track = carousel.current;
        const index = Array.from(track.children).findIndex(card => card.offsetLeft + card.offsetWidth * .5 >= track.scrollLeft);
        if (index >= 0) setSelected(index);
      }}>
        {agents.map((agent, index) => <AgentLens key={agent.id} agent={agent} selected={index === selected} mobile />)}
      </div>
    </div>
  </section>;
}
