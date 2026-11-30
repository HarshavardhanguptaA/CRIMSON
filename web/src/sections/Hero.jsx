import { useEffect, useRef, useState } from 'react';
import { BlurText, CursorGlow, DropText, GlitchText, MagneticButton, responsiveSurface, useHeroTimeline } from '../animations';
import { GlassReflection } from '../animations/interactions/GlassReflection';
import { useAnimations } from '../animations/core/motion.config';
import { agents } from '../data/agents';
import { AgentSigil, StatusMark } from '../components/AgentSigil';
import { Icon } from '../components/BrandArt';
import { Selection, SelectionOption } from '../components/Selection';
import { SectionLink } from '../routing';
import { LionStage } from './LionStage';

function orbitPoint(index) {
  const angle = index * Math.PI / 4 - Math.PI * .375;
  return [50 + 41 * Math.cos(angle), 45 + 35 * Math.sin(angle)];
}

export default function Hero() {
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
    }, 4600);
    return () => clearInterval(timer);
  }, [enabled, touched, visible]);

  function select(index) {
    setTouched(true);
    setSelected(index);
  }

  return (
    <section className="hero" ref={scope} data-light="75 33 1" data-thread-anchor>
      <div className="hero-layout wrap">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker">Multi-agent cybersecurity</p>
          <CursorGlow><DropText lines={['Eight agents.', 'One pride.']} /></CursorGlow>
          <BlurText className="lead">CRIMSON is building eight specialist agents. Each has a defined security scope, from reviewing source code and smart contracts to investigating network activity.</BlurText>
          <div className="actions">
            <MagneticButton as={SectionLink} className="button primary" section="agents">Meet the agents</MagneticButton>
            <SectionLink className="feature-link" section="incident">Follow an incident <Icon name="chevron" /></SectionLink>
          </div>
        </div>
        <div className="hero-visual">
          <LionStage paused={!enabled} />
          <div className="hero-nodes" role="group" aria-label="Explore agent scopes">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {agents.map((item, index) => {
                const [x, y] = orbitPoint(index);
                const path = 'M50 45 L' + x + ' ' + y;
                return <g key={item.id} data-active={selected === index || undefined}><path d={path} /><path className="circuit-current" d={path} pathLength="100" /></g>;
              })}
            </svg>
            {agents.map((item, index) => {
              const [x, y] = orbitPoint(index);
              return <button key={item.id} type="button" style={{ left: x + '%', top: y + '%' }} aria-label={item.name}
                aria-pressed={selected === index} onFocus={() => select(index)} onClick={() => select(index)} onPointerEnter={event => {
                  if (event.pointerType === 'mouse') select(index);
                }}><AgentSigil agent={item} /></button>;
            })}
          </div>
          <div className="hero-preview" {...responsiveSurface}>
            <div className="preview-frame" aria-hidden="true" />
            <div className="product-preview lens">
              <GlassReflection />
              <GlitchText>Agent scope</GlitchText>
              <div className="readout-main"><strong>{agent.name}</strong><StatusMark agent={agent} label /></div>
              <p>{agent.domain}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-rail wrap">
        <Selection as="ul" className="hero-proof agent-dock" aria-label="Agent dock">
          {agents.map((item, index) => <li key={item.id}><SelectionOption type="button"
            active={index === selected} aria-pressed={index === selected} onClick={() => select(index)} onFocus={() => select(index)}>
            {item.name}
          </SelectionOption></li>)}
        </Selection>
      </div>
    </section>
  );
}
