import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react';
import { AnimationContext, GlobalBackground, scrollToPosition, usePageTransition, useReducedMotion } from './animations';
import { ScrollTrigger } from './animations/core/gsap.config';
import { Header, Footer } from './components/SiteChrome';
import { agents } from './data/agents';
import Landing from './pages/Landing';
import { focusSection, pageFor, readRoute, sectionFor } from './routing';
import '@fontsource-variable/geist/wght.css';
import '@fontsource-variable/geist-mono/wght.css';
import './styles/tokens.css';
import './index.css';
import './styles/typography.css';
import './styles/layout.css';
import './styles/controls.css';
import './styles/motion.css';
import './styles/atmosphere.css';
import './styles/chrome.css';
import './styles/hero-roster.css';
import './styles/narrative.css';
import './styles/footer.css';
import './styles/workspace.css';
import './styles/field-notes.css';

const Workspace = lazy(() => import('./pages/Workspace'));
const AgentPage = lazy(() => import('./pages/AgentPage'));
const NotFound = lazy(() => import('./pages/NotFound'));
function RouteBoundary({ children, shouldFocus }) {
  useLayoutEffect(() => {
    if (shouldFocus) document.getElementById('main')?.focus({ preventScroll: true });
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [shouldFocus]);
  return children;
}

export default function App() {
  const [route, setRoute] = useState(readRoute);

  const previousRoute = useRef(route);

  const systemReduced = useReducedMotion();
  const landing = pageFor(route) === '/';
  const workspace = route === '/workspace';
  const isAgentRoute = route.startsWith('/agent/');
  const agent = isAgentRoute ? agents.find(item => route === '/agent/' + item.id) : undefined;
  const page = pageFor(route);

  usePageTransition({ currentRoute: previousRoute, readRoute, pageFor, updateRoute: setRoute });

  useLayoutEffect(() => {
    document.title = (workspace ? 'Workspace' : agent?.name || (landing ? '' : 'Page not found'))
      ? (workspace ? 'Workspace' : agent?.name || 'Page not found') + ' | CRIMSON'
      : 'CRIMSON — Multi-agent security platform';
    const section = sectionFor(route);
    const previous = previousRoute.current;
    previousRoute.current = route;
    if (!section) {
      if (previous !== route || !landing) scrollToPosition(0, false);
      return;
    }

    let cancelled = false;
    let frame;
    const smooth = previous !== route && pageFor(previous) === '/';
    if (route.startsWith('/incident/')) {
      document.getElementById(section)?.focus({ preventScroll: true });
      return;
    }
    function align() {
      if (cancelled) return;
      frame = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        focusSection(section, smooth);
      });
    }
    if (document.fonts?.status === 'loading') document.fonts.ready.then(align);
    else align();
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [route, agent, workspace, landing]);

  return <AnimationContext.Provider value={!systemReduced}>
    <div className="site-experience" data-landing={landing}>
      <GlobalBackground route={page} />

      <a className="skip-link" href="#main" onClick={event => {
        event.preventDefault();
        document.getElementById('main')?.focus();
      }}>Skip to content</a>
      <Header route={route} />
      <Suspense fallback={<main id="main" className="workspace wrap" tabIndex={-1} role="status">Loading page</main>}>
        <RouteBoundary key={page} shouldFocus={!landing}>
          {landing ? <Landing route={route} />
            : workspace ? <Workspace /> : agent ? <AgentPage agent={agent} /> : <NotFound agentRoute={isAgentRoute} />}
        </RouteBoundary>
      </Suspense>
      <Footer />
    </div>
  </AnimationContext.Provider>;
}
