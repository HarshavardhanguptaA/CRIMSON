import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useIsPresent } from 'motion/react';
import { GlassReflection } from '../animations/interactions/GlassReflection';
import { useAnimations } from '../animations/core/motion.config';
import { useAnimationVisibility } from '../animations/hooks/useAnimationVisibility';
import { BorderBeam, MagicBento, MaskReveal, SpotlightCard, responsiveSurface } from '../animations';
import { AgentSigil, StatusMark } from '../components/AgentSigil';
import { Icon } from '../components/BrandArt';
import { Selection, SelectionOption } from '../components/Selection';
import { agents } from '../data/agents';

function LensDetails({ agent }) {
  const present = useIsPresent();
  const enabled = useAnimations();
  return <motion.div className="lens-details" inert={!present || undefined}
    initial={enabled ? { opacity: 0, y: 7 } : false} animate={{ opacity: 1, y: 0 }}
    exit={enabled ? { opacity: 0, y: -5 } : undefined} transition={{ duration: enabled ? .22 : 0 }}>
    <div className="roster-emblem" style={present ? { viewTransitionName: 'agent-sigil-' + agent.id } : undefined}>
      <AgentSigil agent={agent} animate={present} className="agent-art" />
    </div>
    <div className="lens-copy">
      <p className="eyebrow">{agent.domain}</p>
      <h3>{agent.name}</h3>
      <StatusMark agent={agent} label />
      <p>{agent.scope}</p>
    </div>
    <dl className="agent-facts">
      <div><dt>Planned input</dt><dd>{agent.input}</dd></div>
      <div><dt>Planned report</dt><dd>{agent.report}</dd></div>
    </dl>
    <a className="feature-link" href={'#/agent/' + agent.id}>Explore {agent.name} <Icon name="chevron" /></a>
  </motion.div>;
}

export default function Roster({ route }) {
  const [selected, setSelected] = useState(0);
  const scope = useRef(null);
  const optionRefs = useRef([]);
  useAnimationVisibility(scope);
  useEffect(() => { if (route === '/codefence') setSelected(0); }, [route]);

  function keyboard(event, index) {
    const offsets = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (!(event.key in offsets) && !['Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? agents.length - 1
      : (index + offsets[event.key] + agents.length) % agents.length;
    setSelected(next);
    optionRefs.current[next]?.focus({ preventScroll: true });
  }

  return <section ref={scope} className="section wrap roster" id="agents" tabIndex={-1} data-light="67 46 .35" data-thread-anchor>
    <header className="section-heading"><div><p className="eyebrow">The agent roster</p><MaskReveal>Meet the eight.</MaskReveal></div>
      <p className="lead">Each agent has a defined scope. CodeFence is in development and the remaining seven are planned.</p></header>
    <div className="roster-layout">
      <Selection axis="vertical" role="group" aria-label="Choose an agent">
        <MagicBento className="roster-index">
          {agents.map((agent, index) => <li key={agent.id}>
            <SelectionOption className="agent-tile roster-row" ref={element => { optionRefs.current[index] = element; }}
              type="button" active={index === selected} aria-pressed={index === selected}
              onClick={() => setSelected(index)} onFocus={() => setSelected(index)}
              onKeyDown={event => keyboard(event, index)}>
              <GlassReflection /><AgentSigil agent={agent} /><span>{agent.name}</span><StatusMark agent={agent} />
            </SelectionOption>
          </li>)}
        </MagicBento>
      </Selection>
      <SpotlightCard as="article" className="roster-lens lens spotlight" {...responsiveSurface}>
        <BorderBeam />
        <AnimatePresence initial={false}><LensDetails key={agents[selected].id} agent={agents[selected]} /></AnimatePresence>
      </SpotlightCard>
    </div>
  </section>;
}
