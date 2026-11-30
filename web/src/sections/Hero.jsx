import { useEffect, useRef, useState } from 'react';
import { BlurText, CursorGlow, DropText, GlitchText, MagneticButton, responsiveSurface, useHeroTimeline } from '../animations';
import { useAnimations } from '../animations/core/motion.config';
import { agents } from '../data/agents';
import { AgentSigil, StatusMark } from '../components/AgentSigil';
import { SectionLink } from '../routing';
import { LionStage } from './LionStage';

function orbitPoint(index) {
  const angle = index * Math.PI / 4 - Math.PI * .375;
  return [50 + 43 * Math.cos(angle), 46 + 38 * Math.sin(angle)];
}

export default function Hero({ paused, toggleMotion, systemReduced }) {
  const scope = useRef(null);
  const [selected, setSelected] = useState(0);
  const [touched, setTouched] = useState(false);
  const [visible, setVisible] = useState(true);
  const enabled = useAnimations();
  const agent = agents[selected];
  useHeroTimeline(scope);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(scope.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!enabled || touched || !visible) return;
    const timer = setInterval(() => {
      if (!document.hidden) setSelected(value => (value + 1) % agents.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [enabled, touched, visible]);

  function select(index) {
    setTouched(true);
    setSelected(index);
  }
  return (
    <section className="hero" ref={scope} data-light="72 34 1" data-thread-anchor>
      <div className="hero-layout wrap">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><span className="signal" aria-hidden="true" />A modular multi-agent cybersecurity platform</p>
          <CursorGlow><DropText lines={['Eight agents.', 'One pride.']} /></CursorGlow>
          <BlurText className="lead">CRIMSON is a security platform being built around eight specialist agents for code, contracts, web applications, networks, credentials, dependencies, phishing and threat intelligence. CodeFence is the first in development. No live analysis is available yet.</BlurText>
          <div className="actions">
            <MagneticButton as={SectionLink} className="button primary" section="agents">Meet the agents</MagneticButton>
            <SectionLink className="button secondary" section="incident">Follow an incident</SectionLink>
          </div>
        </div>
        <div className="hero-visual">
          <LionStage paused={paused} />
          <div className="hero-nodes" role="group" aria-label="Explore agent scopes">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {agents.map((item, index) => {
                const [x, y] = orbitPoint(index);
                const path = 'M50 48 L' + x + ' ' + y;
                return <g key={item.id} data-active={selected === index || undefined}><path d={path} /><path className="circuit-current" d={path} pathLength="100" /></g>;
              })}
            </svg>
            {agents.map((item, index) => {
              const [x, y] = orbitPoint(index);
              return <button key={item.id} type="button" style={{ left: x + '%', top: y + '%' }} aria-label={item.name}
                aria-pressed={selected === index} onFocus={() => select(index)} onClick={() => select(index)} onPointerEnter={event => {
                  if (event.pointerType === 'mouse') select(index);
                }}><AgentSigil agent={item} /><StatusMark agent={item} /></button>;
            })}
          </div>
          <div className="hero-preview" {...responsiveSurface}>
            <div className="preview-frame" aria-hidden="true" />
            <div className="product-preview glass spotlight">
              <div className="preview-bar"><span>{agent.name}</span><GlitchText>Agent scope</GlitchText></div>
              <p>{agent.domain}<StatusMark agent={agent} label /></p>
            </div>
          </div>
          {!systemReduced && <button type="button" className="stage-pause button secondary"
            aria-label={paused ? 'Resume ambient motion' : 'Pause ambient motion'} onClick={toggleMotion}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" strokeWidth="1.5"><path d={paused ? 'M8 5l11 7-11 7z' : 'M9 5v14m6-14v14'} /></svg>
          </button>}
        </div>
      </div>
      <div className="hero-rail wrap">
        <ul className="hero-proof agent-dock" aria-label="Agent dock">
          {agents.map((item, index) => <li key={item.id}><button type="button" aria-pressed={index === selected}
            onClick={() => select(index)} onFocus={() => select(index)}><AgentSigil agent={item} /><span>{item.name}</span><StatusMark agent={item} /></button></li>)}
        </ul>
        <p className="status-legend"><StatusMark agent={agents[0]} label /><StatusMark agent={agents[1]} label /></p>
      </div>
    </section>
  );
}
