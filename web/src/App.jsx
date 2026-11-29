import { useLayoutEffect, useRef, useState } from 'react';
import { CodeFenceLab } from './crimson/CodeFenceLab';
import { GlassOption, GlassSelection } from './components/GlassSelection';
import {
  AnimationContext, AsciiScene, BlurText, BorderBeam, CursorGlow, DecryptedText, DropText,
  GlobalBackground, GlitchText, MagicBento, MagneticButton, MaskReveal, reducedMotion,
  responsiveSurface, ScrollProgress, ScrollReveal, scrollToPosition, ScrollText, SectionTransition,
  SmoothScroll, SpotlightCard, TracingBeam, useArchitectureTimeline, useHeroTimeline,
  usePageTransition, useReducedMotion,
} from './animations';
import './styles/design-tokens.css';
import './index.css';
import './crimson/crimson.css';
import './crimson/experience.css';
import './styles/glass.css';
import './styles/typography.css';
import './styles/animations.css';
import './styles/controls.css';

const agents = [
  { id: 'codefence', name: 'CodeFence', domain: 'Solidity smart contract analysis', scope: 'Review Solidity contracts for security issues and inspect proposed fixes.', mark: 'code' },
  { id: 'codeguard', name: 'CodeGuard', domain: 'Source code security', scope: 'Identify risky patterns in application source code.', mark: 'brackets' },
  { id: 'websentinel', name: 'WebSentinel', domain: 'Web application security', scope: 'Review authorised web applications and their configurations.', mark: 'web' },
  { id: 'phishguard', name: 'PhishGuard', domain: 'Phishing detection', scope: 'Inspect suspicious messages, links and sender signals.', mark: 'mail' },
  { id: 'netwatch', name: 'NetWatch', domain: 'Network security', scope: 'Review network logs and traffic indicators.', mark: 'pulse' },
  { id: 'secretshield', name: 'SecretShield', domain: 'Credential detection', scope: 'Identify exposed credentials in source files.', mark: 'lock' },
  { id: 'dependencyguard', name: 'DependencyGuard', domain: 'Dependency security', scope: 'Compare dependency versions with published security advisories.', mark: 'layers' },
  { id: 'threatlens', name: 'ThreatLens', domain: 'Threat intelligence', scope: 'Add threat context to security findings.', mark: 'target' },
];

const iconPaths = {
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16',
  brackets: 'M8 4H4v16h4m8-16h4v16h-4M10 12h4',
  web: 'M3 5h18v14H3zM3 9h18m-14 4h4m-4 3h7',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  pulse: 'M2 12h5l3-7 4 14 3-7h5',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3',
  layers: 'm12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5',
  target: 'M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6m-6-3a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  file: 'M5 3h10l4 4v14H5zM14 3v5h5M8 12h8m-8 4h8',
  chevron: 'm9 5 7 7-7 7',
};

const agentBranches = [
  'M300 0v18q0 14-14 14H113q-13 0-13 14v46',
  'M300 0v92',
  'M300 0v18q0 14 14 14h173q13 0 13 14v46',
];

const agentIllustrations = {
  codefence: 'M60 12 101 26v27q0 24-41 39Q19 77 19 53V26l41-14ZM24 66H10V42h9m82 0h9v24H96M47 39 34 52l13 13m26-26 13 13-13 13m-9-30-8 34',
  codeguard: 'M43 16H24v68h19m34-68h19v68H77M36 34h10m8 0h28M37 50h34m8 0h5M36 66h13m7 0h22M16 38v24m88-24v24',
  websentinel: 'M11 24h98v57H11zM11 37h98M20 31h3m4 0h3m4 0h3m39 13 19 11v13l-19 9-17-9V55l17-11Zm-52 8h22m-22 9h14m-14 9h20',
  phishguard: 'M23 33h74v50H23zM23 34l37 26 37-26m-74 49 25-29m49 29L72 54M30 23h60m-51-9h42M18 40H9m9 9H4m14 9h-6',
  netwatch: 'M60 9a41 41 0 1 0 0 82 41 41 0 0 0 0-82Zm0 12a29 29 0 1 0 0 58 29 29 0 0 0 0-58Zm0-16v90M15 50h90M26 68l15-22 11 13 15-24 14 18 15-15',
  secretshield: 'M37 44V30a23 23 0 0 1 46 0v14m-48 0h50v40H35zM60 55a6 6 0 0 0-2 12v7h4v-7a6 6 0 0 0-2-12ZM26 56H13v19h12m69-19h13v19H95',
  dependencyguard: 'm60 12 49 22-49 22-49-22 49-22Zm-49 36 49 22 49-22M11 63l49 22 49-22M60 12v23m-23 11 23-11 24 11M11 34v29m98-29v29',
  threatlens: 'M40 12H18v24m62-24h22v24M18 65v23h22m62-23v23H80M32 50a28 28 0 1 0 56 0 28 28 0 0 0-56 0Zm13 0a15 15 0 1 0 30 0 15 15 0 0 0-30 0Zm15-37v74M22 50h76',
};

function Icon({ name, className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  );
}

const lionIcon = import.meta.env.BASE_URL + 'cyber-lion-icon.png';
const lionSymbol = import.meta.env.BASE_URL + 'cyber-lion-symbol.png';

function Brand() {
  return (
    <a className="brand" href="#/" onClick={event => {
      if ((window.location.hash && window.location.hash !== '#/') || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const paused = event.currentTarget.closest('[data-motion="paused"]');
      scrollToPosition(0, !paused && !reducedMotion());
    }}>
      <img src={lionIcon} alt="" width="34" height="34" />
      <span className="wordmark">CRIMSON</span>
    </a>
  );
}

function focusSection(id, smooth = true) {
  const section = document.getElementById(id);
  if (!section) return;
  section.focus({ preventScroll: true });
  const motionPaused = section.closest('[data-motion="paused"]');
  scrollToPosition(section, smooth && !motionPaused && !reducedMotion());
}

function SectionLink({ section, children, ...props }) {
  const href = '#/' + section;
  return (
    <a {...props} href={href} onClick={event => {
      if (window.location.hash !== href || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      focusSection(section);
    }}>{children}</a>
  );
}

function Header({ route }) {
  return (
    <header className="site-nav wrap glass">
      <Brand />
      <GlassSelection as="nav" aria-label="Main navigation">
        <GlassOption as={SectionLink} section="agents" active={route === '/agents'}
          aria-current={route === '/agents' ? 'location' : undefined}>Agents</GlassOption>
        <GlassOption as={SectionLink} section="codefence" active={route === '/codefence' || route === '/lab'}
          aria-current={route === '/codefence' || route === '/lab' ? 'location' : undefined}>CodeFence</GlassOption>
        <GlassOption as={SectionLink} section="workflow" active={route === '/workflow'}
          aria-current={route === '/workflow' ? 'location' : undefined}>Architecture</GlassOption>
      </GlassSelection>
      <MagneticButton className="button nav-action" href="#/workspace"
        aria-current={route === '/workspace' ? 'page' : undefined}>Open workspace</MagneticButton>
    </header>
  );
}

function Footer({ paused, systemReduced, toggleMotion }) {
  return (
    <footer className="site-footer wrap">
      <Brand />
      <nav aria-label="Footer navigation">
        <SectionLink section="agents">Agent directory</SectionLink>
        <SectionLink section="workflow">Architecture</SectionLink>
        <a href="#/workspace">Workspace</a>
      </nav>
      <details className="motion-settings">
        <summary>Motion settings</summary>
        {systemReduced ? <p>Reduced motion follows your device settings.</p> : (
          <GlassSelection role="group" aria-label="Site animation">
            <GlassOption type="button" active={!paused} aria-pressed={!paused} onClick={paused ? toggleMotion : undefined}>On</GlassOption>
            <GlassOption type="button" active={paused} aria-pressed={paused} onClick={paused ? undefined : toggleMotion}>Paused</GlassOption>
          </GlassSelection>
        )}
      </details>
    </footer>
  );
}

const scopeGroups = [
  ['code', 'Code & contracts', 'Source code · Smart contracts'],
  ['web', 'Applications & networks', 'Web apps · Network security'],
  ['lock', 'Identity & communications', 'Credential protection · Phishing'],
  ['layers', 'Supply chain & intelligence', 'Dependencies · Threat intelligence'],
];

function PlatformPreview() {
  return (
    <div className="hero-preview" {...responsiveSurface}>
      <div className="preview-frame" aria-hidden="true" />
      <div className="product-preview glass spotlight">
        <div className="preview-bar">
          <span><Icon name="layers" /> Agent coverage</span>
          <GlitchText>Planned scopes</GlitchText>
        </div>
        <ul className="preview-editor coverage-list">
          {scopeGroups.map(([icon, title, detail]) => (
            <li key={title}><Icon name={icon} /><div><strong>{title}</strong><span>{detail}</span></div></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function LionStage({ paused }) {
  return (
    <div className="lion-stage" aria-hidden="true">
      <div className="stage-orbits"><i /><i /><i /></div>
      <AsciiScene paused={paused} />
      <svg className="stage-circuits" viewBox="0 0 640 550" fill="none" preserveAspectRatio="none">
        <path d="M4 107h125l43 43h85M635 94H518l-54 54h-53M635 354h-78l-52-52h-58M6 342h86l49-49h59M120 510v-72l82-82h44m265 154v-76l-68-68h-37" />
        <path className="circuit-current" pathLength="100" d="M4 107h125l43 43h85M635 94H518l-54 54h-53M635 354h-78l-52-52h-58M6 342h86l49-49h59M120 510v-72l82-82h44m265 154v-76l-68-68h-37" />
        <path className="circuit-plate" d="M3 477 111 408h412l114 69H3Z M3 477v57h634v-57M111 408v40m412-40v40M38 511h564" />
        <path className="circuit-plate plate-current" pathLength="100" d="M3 477 111 408h412l114 69H3Z" />
        <g className="circuit-ports">
          <circle cx="129" cy="107" r="3" /><circle cx="518" cy="94" r="3" />
          <circle cx="92" cy="342" r="3" /><circle cx="557" cy="354" r="3" />
          <circle cx="120" cy="510" r="3" /><circle cx="511" cy="510" r="3" />
        </g>
      </svg>
      <div className="lion-position">
        <div className="lion-emblem">
          <img src={lionSymbol} alt="" width="832" height="832" fetchPriority="high" />
          <div className="lion-reflection" />
        </div>
      </div>
    </div>
  );
}

function Hero({ paused }) {
  const scope = useRef(null);
  useHeroTimeline(scope);
  return (
    <section className="hero" ref={scope}>
      <div className="hero-ambient" aria-hidden="true" />
      <div className="hero-layout wrap">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><span className="signal" aria-hidden="true" /> Multi-agent security platform</p>
          <CursorGlow><DropText lines={['Eight agents.', 'One pride.']} /></CursorGlow>
          <BlurText className="lead">CRIMSON is building one workspace for specialised security agents across code, applications and infrastructure. Each agent will review a distinct security domain and report its findings with supporting evidence.</BlurText>
          <div className="actions">
            <MagneticButton as={SectionLink} className="button primary" section="agents">Explore agents</MagneticButton>
            <SectionLink className="button secondary" section="workflow">See how it works</SectionLink>
          </div>
        </div>
        <div className="hero-visual">
          <LionStage paused={paused} />
          <PlatformPreview />
        </div>
      </div>
      <div className="hero-rail wrap">
        <ul className="hero-proof" aria-label="Platform design">
          <li><Icon name="target" /><div><strong>Eight agent scopes</strong><span>One engine in development</span></div></li>
          <li><Icon name="layers" /><div><strong>Independent engines</strong><span>Planned API integrations</span></div></li>
          <li><Icon name="file" /><div><strong>Shared review format</strong><span>Evidence, severity and remediation</span></div></li>
        </ul>
      </div>
    </section>
  );
}

function PlatformOverview() {
  return (
    <section className="section wrap overview" aria-labelledby="overview-heading">
      <div className="narrative-layout">
        <div>
          <p className="eyebrow">What CRIMSON is</p>
          <MaskReveal id="overview-heading">One place to review security findings.</MaskReveal>
        </div>
        <div className="overview-copy">
          <p className="lead">A vulnerable web endpoint, an exposed credential and an outdated dependency call for different checks. CRIMSON is designed to route each review to a specialist engine and present its evidence in a shared workspace.</p>
          <p className="lead">The workspace currently offers the agent directory and educational examples. Engine integrations and live reviews are planned.</p>
        </div>
      </div>
    </section>
  );
}

function FeaturedAgent() {
  return (
    <section id="codefence" className="section feature-section" tabIndex={-1}>
      <div className="wrap narrative-layout">
        <div className="feature-copy">
          <p className="eyebrow"><DecryptedText>CodeFence</DecryptedText> · First agent in development</p>
          <MaskReveal variant="words">A closer look at Solidity contracts.</MaskReveal>
          <p className="lead">CodeFence is being built to help developers inspect contract findings and evaluate changes before applying them.</p>
          <SectionLink className="feature-link" section="lab">Open the interactive demo <Icon name="chevron" /></SectionLink>
        </div>
        <ScrollReveal as="dl" className="feature-details glass spotlight" {...responsiveSurface}>
          <div><dt><Icon name="file" /> Input</dt><dd>Solidity contract source</dd></div>
          <div><dt><Icon name="target" /> Review</dt><dd>Affected lines, severity and explanation</dd></div>
          <div><dt><Icon name="code" /> Remediation</dt><dd>Proposed changes to evaluate and test</dd></div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function AgentCatalogue({ showScope = false }) {
  const List = showScope ? 'ul' : MagicBento;
  const Card = showScope ? 'a' : SpotlightCard;
  return (
    <List className={showScope ? 'agent-list' : undefined}>
      {agents.map((agent, index) => (
        <li key={agent.id} className={showScope ? undefined : 'tile-' + agent.id}>
          <Card className={showScope ? 'agent-row' : 'agent-tile glass'} href={'#/agent/' + agent.id}>
            {!showScope && <BorderBeam phase={index / agents.length} />}
            <span className="agent-icon"><Icon name={agent.mark} /></span>
            {!showScope && (
              <span className="agent-art" aria-hidden="true">
                <svg viewBox="0 0 120 100" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                  <path d={agentIllustrations[agent.id]} />
                </svg>
              </span>
            )}
            <span className="agent-name">{agent.name}</span>
            <span className="agent-domain">{showScope ? agent.scope : agent.domain}</span>
            <span className={'agent-status' + (agent.id === 'codefence' ? ' in-development' : '')}>
              {agent.id === 'codefence' ? 'In development' : 'Planned'}
            </span>
            <Icon name="chevron" className="row-chevron" />
          </Card>
        </li>
      ))}
    </List>
  );
}

function Architecture() {
  const scope = useRef(null);
  useArchitectureTimeline(scope);
  return (
    <section id="workflow" className="section wrap" ref={scope} tabIndex={-1}>
      <div className="section-heading">
        <div><p className="eyebrow">How it works · Planned architecture</p><MaskReveal variant="chars">How a review would run.</MaskReveal></div>
        <p className="lead">Each agent will have a dedicated engine and API. The workspace will route requests and put findings in a consistent format.</p>
      </div>
      <ScrollReveal className="workflow-panel glass">
        <div className="agent-network" role="group" aria-label="Illustration of planned connections from the CRIMSON gateway to independent agent APIs">
          <div className="network-node">
            <img src={lionIcon} alt="" width="38" height="38" />
            <strong>CRIMSON gateway</strong>
          </div>
          <svg className="network-branches" viewBox="0 0 600 92" fill="none" preserveAspectRatio="none" aria-hidden="true">
            {agentBranches.map(path => <path key={path} d={path} />)}
            {agentBranches.map(path => <path key={path + '-trace'} d={path} pathLength="1" className="network-trace" />)}
            {agentBranches.map(path => <path key={path + '-signal'} d={path} pathLength="100" className="branch-signal" />)}
          </svg>
          <div className="network-agents">
            {agents.map(agent => (
              <a key={agent.id} className="network-node" href={'#/agent/' + agent.id}><Icon name={agent.mark} />{agent.name}</a>
            ))}
          </div>
        </div>
        <ol className="workflow">
          <li><Icon name="file" /><h3>Choose an input</h3><p>Select the relevant agent and provide a supported input, such as a Solidity contract.</p></li>
          <li><Icon name="layers" /><h3>Run a dedicated engine</h3><p>The planned gateway will route each request to the relevant agent API.</p></li>
          <li><Icon name="target" /><h3>Review findings together</h3><p>Compare severity, evidence and proposed fixes while keeping each finding tied to its source.</p></li>
        </ol>
      </ScrollReveal>
    </section>
  );
}

function Collaboration() {
  return (
    <section className="section wrap collaboration">
      <div className="section-heading">
        <div><p className="eyebrow">Planned collaboration</p><MaskReveal>Keep findings tied to their evidence.</MaskReveal></div>
        <p className="lead">A single review could involve contract code, exposed credentials and dependencies. Each finding would keep its source so the review can be traced back to the right engine and input.</p>
      </div>
      <TracingBeam>
        <ol className="collaboration-flow glass">
          <li><Icon name="file" /><div><strong>Record the source</strong><p>Keep the agent and reviewed input with each finding.</p></div></li>
          <li><Icon name="layers" /><div><strong>Use a shared format</strong><p>Represent severity, evidence and proposed changes consistently.</p></div></li>
          <li><Icon name="target" /><div><strong>Review the evidence</strong><p>Follow a finding back to its affected lines before making changes.</p></div></li>
        </ol>
      </TracingBeam>
    </section>
  );
}

function Roadmap() {
  return (
    <section className="section wrap roadmap">
      <div className="section-heading">
        <div><p className="eyebrow">Development roadmap</p><ScrollText><MaskReveal variant="words">What comes next.</MaskReveal></ScrollText></div>
        <p className="lead">The integration order starts with Solidity. The other agent scopes are planned.</p>
      </div>
      <SectionTransition>
        <ol className="roadmap-steps glass">
          <li><small>Available</small><strong>Educational lab</strong><p>Explore annotated Solidity patterns and reviewed examples.</p></li>
          <li><small>In development</small><strong>CodeFence</strong><p>Build the first dedicated engine and connect it to the workspace.</p></li>
          <li><small>Planned</small><strong>More agent engines</strong><p>Extend the shared review workflow to other security inputs.</p></li>
        </ol>
      </SectionTransition>
    </section>
  );
}

function Landing({ paused }) {
  return (
    <main id="main" className="landing" tabIndex={-1}>
      <GlobalBackground />
      <ScrollProgress />
      <Hero paused={paused} />
      <PlatformOverview />
      <FeaturedAgent />
      <section id="lab" className="section demo-section" tabIndex={-1}>
        <div className="wrap">
          <div className="section-heading">
            <div><p className="eyebrow">Interactive CodeFence demo</p><MaskReveal>Review a finding line by line.</MaskReveal></div>
            <p className="lead">Choose a vulnerability example, compare the original and revised Solidity, and read the reasoning behind the change.</p>
          </div>
          <SectionTransition><CodeFenceLab /></SectionTransition>
        </div>
      </section>
      <Architecture />
      <section id="agents" className="section wrap" tabIndex={-1}>
        <div className="section-heading">
          <div><p className="eyebrow">Agent ecosystem</p><MaskReveal variant="chars">Which agents are planned?</MaskReveal></div>
          <p className="lead">Explore the eight planned security scopes. CodeFence is the first agent in development.</p>
        </div>
        <AgentCatalogue />
      </section>
      <Collaboration />
      <Roadmap />
      <section className="section wrap closing">
        <div className="closing-panel glass">
          <div>
            <MaskReveal>Explore the CRIMSON workspace.</MaskReveal>
            <p className="lead">Open any agent page to see its scope and development status.</p>
          </div>
          <MagneticButton className="button primary" href="#/workspace">Open workspace</MagneticButton>
        </div>
      </section>
    </main>
  );
}

function Workspace() {
  return (
    <main id="main" className="workspace wrap" tabIndex={-1}>
      <p className="eyebrow">CRIMSON workspace</p>
      <h1>Agent workspace.</h1>
      <p className="lead">Browse the planned agents and open the CodeFence lessons. Live analysis will become available as engines are integrated.</p>
      <section className="workspace-directory" aria-labelledby="workspace-agents">
        <h2 id="workspace-agents">Agent directory</h2>
        <AgentCatalogue showScope />
      </section>
    </main>
  );
}

function AgentPage({ agent }) {
  if (!agent) {
    return (
      <main id="main" className="workspace wrap" tabIndex={-1}>
        <h1>Agent not found.</h1>
        <a className="button secondary" href="#/workspace">Return to workspace</a>
      </main>
    );
  }

  const isCodeFence = agent.id === 'codefence';
  return (
    <main id="main" className="workspace wrap" tabIndex={-1}>
      <a className="back-link" href="#/workspace">Workspace</a>
      <p className="eyebrow">{agent.domain}</p>
      <h1>{agent.name}</h1>
      <p className="lead">{agent.scope}</p>
      {isCodeFence ? (
        <section className="workspace-directory" aria-labelledby="agent-content">
          <h2 id="agent-content">Educational lab</h2>
          <CodeFenceLab />
        </section>
      ) : (
        <section className="agent-notice glass" aria-labelledby="agent-content">
          <p className="eyebrow">Planned agent</p>
          <h2 id="agent-content">Integration pending</h2>
          <p>The workspace will connect to this agent once its independent engine and API are ready.</p>
        </section>
      )}
    </main>
  );
}

const landingSections = new Set(['/agents', '/workflow', '/codefence', '/lab']);
const readRoute = () => window.location.hash.slice(1) || '/';
const motionKey = 'crimson:motion-paused';
function readMotion() {
  try { return localStorage.getItem(motionKey) === 'true'; } catch { return false; }
}
const pageFor = route => route === '/workspace' || route.startsWith('/agent/') ? route : '/';

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [paused, setPaused] = useState(readMotion);
  const systemReduced = useReducedMotion();
  const previousRoute = useRef(route);
  const motionPaused = useRef(paused);
  const isAgentRoute = route.startsWith('/agent/');
  const agent = agents.find(item => route === '/agent/' + item.id);
  const isWorkspace = route === '/workspace';

  usePageTransition({ currentRoute: previousRoute, readRoute, pageFor, updateRoute: setRoute, motionPaused });

  useLayoutEffect(() => {
    document.title = isWorkspace ? 'Workspace | CRIMSON'
      : isAgentRoute ? (agent?.name ?? 'Agent not found') + ' | CRIMSON'
        : 'CRIMSON — Multi-agent security platform';

    if (landingSections.has(route)) {
      focusSection(route.slice(1), previousRoute.current !== route && pageFor(previousRoute.current) === '/');
    } else {
      if (previousRoute.current !== route) {
        document.getElementById('main')?.focus({ preventScroll: true });
      }
      scrollToPosition(0, false);
    }
    previousRoute.current = route;
  }, [route, agent, isWorkspace, isAgentRoute]);

  return (
    <AnimationContext.Provider value={!paused && !systemReduced}>
    <div className="site-experience" data-motion={paused ? 'paused' : undefined}>
      <SmoothScroll />
      <a className="skip-link" href="#main" onClick={event => {
        event.preventDefault();
        document.getElementById('main')?.focus();
      }}>Skip to content</a>
      <Header route={route} />
      {isAgentRoute ? <AgentPage key={route} agent={agent} />
        : isWorkspace ? <Workspace />
          : <Landing paused={paused} />}
      <Footer paused={paused} systemReduced={systemReduced} toggleMotion={() => {
        motionPaused.current = !motionPaused.current;
        try { localStorage.setItem(motionKey, String(motionPaused.current)); } catch { /* storage may be unavailable */ }
        setPaused(motionPaused.current);
      }} />
    </div>
    </AnimationContext.Provider>
  );
}

