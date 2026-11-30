import { useEffect, useRef, useState } from 'react';
import { MagneticButton, responsiveSurface, ScrollText, scrollToPosition, reducedMotion } from '../animations';
import { GlassSelection, GlassOption } from './GlassSelection';
import { Icon, lionIcon } from './BrandArt';
import { agents } from '../data/agents';
import { pageFor, SectionLink, sectionFor } from '../routing';

const links = [['agents', 'Agents'], ['workflow', 'Architecture'], ['lab', 'Field notes'], ['roadmap', 'Roadmap']];

function Brand() {
  return <a className="brand" href="#/" onClick={event => {
    if (window.location.hash !== '#/' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    scrollToPosition(0, !reducedMotion() && !event.currentTarget.closest('[data-motion="paused"]'));
  }}><img src={lionIcon} alt="" width="34" height="34" /><span className="wordmark">CRIMSON</span></a>;
}

export function Header({ route }) {
  const sheet = useRef(null);
  const trigger = useRef(null);
  const [hovered, setHovered] = useState(null);
  const [section, setSection] = useState(null);
  const [raised, setRaised] = useState(false);
  const landing = pageFor(route) === '/';

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setRaised(window.scrollY > 24);
      if (!landing) return;
      let visible = null;
      for (const [id] of links) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= innerHeight * .38) visible = id;
      }
      setSection(visible);
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', scroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', scroll);
      cancelAnimationFrame(frame);
    };
  }, [landing, route]);

  const current = landing ? section || sectionFor(route) : null;
  return (
    <header className="site-nav wrap glass" data-raised={raised || undefined}>
      <Brand />
      <GlassSelection as="nav" aria-label="Main navigation" onPointerLeave={() => setHovered(null)} onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHovered(null);
      }}>
        {links.map(([id, label]) => <GlassOption key={id} as={SectionLink} section={id}
          onPointerEnter={() => setHovered(id)} onFocus={() => setHovered(id)}
          active={(hovered || current) === id} aria-current={current === id ? 'location' : undefined}>{label}</GlassOption>)}
      </GlassSelection>
      <MagneticButton className="button secondary nav-action" href="#/workspace" aria-current={route === '/workspace' ? 'page' : undefined}>Workspace</MagneticButton>
      <button className="menu-trigger button secondary" ref={trigger} aria-haspopup="dialog" onClick={() => sheet.current.showModal()}>Menu</button>
      <dialog id="navigation-sheet" className="mobile-sheet" ref={sheet}
        aria-label="Site navigation" onClose={() => trigger.current.focus({ preventScroll: true })}>
        <div className="sheet-top"><Brand /><button className="button secondary" onClick={() => sheet.current.close()}>Close</button></div>
        {links.map(([id, label]) => <SectionLink key={id} section={id} onClick={() => sheet.current.close()}>{label}</SectionLink>)}
        <a href="#/workspace" onClick={() => sheet.current.close()}>Workspace</a>
      </dialog>
    </header>
  );
}

export function Footer({ paused, systemReduced, toggleMotion }) {
  return (
    <footer className="site-footer wrap" data-light="50 100 .70" data-thread-anchor>
      <div className="footer-columns">
        <nav aria-label="Footer navigation">{links.map(([id, label]) => <SectionLink key={id} section={id}>{label}</SectionLink>)}<a href="#/workspace">Workspace</a></nav>
        <nav aria-label="Agent pages">{agents.map(agent => <a key={agent.id} href={'#/agent/' + agent.id}>{agent.name}</a>)}</nav>
        <div>
          <button className="motion-switch" type="button" role="switch" aria-checked={!paused && !systemReduced}
            disabled={systemReduced} onClick={toggleMotion}><span className="switch-track" aria-hidden="true" />Animations</button>
          {systemReduced && <p>Reduced motion follows your device settings.</p>}
          <p>Frontend preview. No agent performs analysis yet.</p>
        </div>
      </div>
      <ScrollText><a className="footer-wordmark" href="#/" {...responsiveSurface}>CRIMSON</a></ScrollText>
      <img src={lionIcon} alt="" width="40" height="40" data-thread-end />
    </footer>
  );
}
