import { useEffect, useRef, useState } from 'react';
import { responsiveSurface, ScrollText, scrollToPosition, reducedMotion } from '../animations';
import { Selection, SelectionOption } from './Selection';
import { Icon, lionIcon } from './BrandArt';
import { agents } from '../data/agents';
import { pageFor, SectionLink, sectionFor } from '../routing';

const links = [['agents', 'Agents'], ['workflow', 'Architecture'], ['lab', 'Field notes'], ['roadmap', 'Roadmap']];

function Brand() {
  return <a className="brand" href="#/" onClick={event => {
    if (window.location.hash !== '#/' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    scrollToPosition(0, !reducedMotion());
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
    <header className="site-nav" data-raised={raised || undefined}>
      <Brand />
      <Selection as="nav" aria-label="Main navigation" onPointerLeave={() => setHovered(null)} onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHovered(null);
      }}>
        {links.map(([id, label]) => <SelectionOption key={id} as={SectionLink} section={id}
          onPointerEnter={() => setHovered(id)} onFocus={() => setHovered(id)}
          active={(hovered || current) === id} aria-current={current === id ? 'location' : undefined}>{label}</SelectionOption>)}
      </Selection>
      <a className="nav-action" href="#/workspace" aria-current={route === '/workspace' ? 'page' : undefined}>Workspace <Icon name="chevron" /></a>
      <button className="menu-trigger" ref={trigger} aria-haspopup="dialog" onClick={() => sheet.current.showModal()}>Menu</button>
      <dialog id="navigation-sheet" className="mobile-sheet" ref={sheet}
        aria-label="Site navigation" onClose={() => trigger.current.focus({ preventScroll: true })}>
        <div className="sheet-top"><Brand /><button onClick={() => sheet.current.close()}>Close</button></div>
        {links.map(([id, label]) => <SectionLink key={id} section={id} onClick={() => sheet.current.close()}>{label}</SectionLink>)}
        <a href="#/workspace" onClick={() => sheet.current.close()}>Workspace</a>
      </dialog>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer wrap" data-light="55 76 .2" data-thread-anchor>
      <div className="footer-columns">
        <div className="footer-intro"><Brand /><p>Eight specialist security agents. CodeFence is in development.</p></div>
        <nav aria-label="Footer navigation"><span className="footer-title">Explore</span>
          {links.map(([id, label]) => <SectionLink key={id} section={id}>{label}</SectionLink>)}
          <a href="#/workspace">Workspace</a>
        </nav>
        <nav aria-label="Agent pages"><span className="footer-title">Agents</span>
          {agents.map(agent => <a key={agent.id} href={'#/agent/' + agent.id}>{agent.name}</a>)}
        </nav>
      </div>
      <ScrollText><a className="footer-wordmark" href="#/" {...responsiveSurface}>CRIMSON</a></ScrollText>
      <div className="footer-end"><span>Frontend preview</span><img src={lionIcon} alt="" width="30" height="30" data-thread-end /></div>
    </footer>
  );
}
