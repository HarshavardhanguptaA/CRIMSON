import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { DecryptedText, MaskReveal, scrollToPosition } from '../animations';
import { gsap, useGSAP } from '../animations/core/gsap.config';
import { useAnimations } from '../animations/core/motion.config';
import { useTypographyReady } from '../animations/hooks/useTypographyReady';
import { splitText } from '../animations/typography/SplitText';
import { AgentSigil } from '../components/AgentSigil';
import { agents } from '../data/agents';
import { incidentSteps } from '../data/incident';
import { SectionLink } from '../routing';

const names = new Map(agents.map(agent => [agent.id, agent]));

function IncidentIntro() {
  const ref = useRef(null);
  const enabled = useAnimations();
  const fontsReady = useTypographyReady();
  useGSAP(() => {
    if (!enabled || !fontsReady) return;
    const split = splitText(ref.current, 'words', {
      mask: false,
      onSplit: instance => gsap.from(instance.words, { color: 'var(--quiet)', stagger: .06,
        scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'center 45%', scrub: true } }),
    });
    return () => split.revert();
  }, { scope: ref, dependencies: [enabled, fontsReady], revertOnUpdate: true });
  return <p ref={ref} className="lead">A single incident can move from an inbox to a repository to the network. Each step needs a different kind of attention.</p>;
}

export default function Incident({ route }) {
  const [index, setIndex] = useState(0);
  const steps = useRef([]);
  const ticks = useRef([]);
  const wanted = incidentSteps.findIndex(step => route === '/incident/' + step[0]);
  const enabled = useAnimations();
  const fontsReady = useTypographyReady();

  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(entries => {
      const active = entries.find(entry => entry.isIntersecting);
      if (active) setIndex(steps.current.indexOf(active.target));
    }, { rootMargin: '-39% 0px -43% 0px' });
    steps.current.forEach(step => observer.observe(step));
    return () => observer.disconnect();
  }, [enabled]);

  useEffect(() => {
    if (wanted < 0 || !fontsReady) return;
    const frame = requestAnimationFrame(() => {
      const step = steps.current[wanted];
      step.focus({ preventScroll: true });
      step.scrollIntoView({ behavior: 'instant' });
      setIndex(wanted);
    });
    return () => cancelAnimationFrame(frame);
  }, [wanted, fontsReady]);

  function choose(next) {
    const step = steps.current[next];
    const margin = parseFloat(getComputedStyle(step).scrollMarginTop) || 0;
    scrollToPosition(step.getBoundingClientRect().top + window.scrollY - margin, enabled);
    setIndex(next);
  }

  const [id, , evidence] = incidentSteps[index];
  const agent = names.get(id);
  return <section id="incident" className="section wrap incident" tabIndex={-1} data-light="30 50 .28" data-thread-anchor>
    <header className="section-heading incident-intro">
      <div><p className="eyebrow">Illustrative incident</p><MaskReveal>One attack rarely stays in one place.</MaskReveal></div>
      <div><IncidentIntro /><p className="incident-note">This example contains no scanner output.</p>
        <SectionLink className="feature-link" section="agents">Skip story</SectionLink></div>
    </header>
    <div className="incident-layout">
      <ol className="incident-story">
        {incidentSteps.map(([stepId, title, artifact, explanation], step) => (
          <li key={stepId} ref={element => { steps.current[step] = element; }} id={'step-' + stepId}
            tabIndex={-1} data-current={step === index || undefined}>
            <span className="incident-step-number" aria-hidden="true">{String(step + 1).padStart(2, '0')}</span>
            <div><p className="eyebrow">{names.get(stepId).name}</p>
              <MaskReveal as="h3" variant="lines">{title}</MaskReveal>
              <p>{explanation}</p><code>{artifact}</code>
            </div>
          </li>
        ))}
      </ol>
      {enabled && <aside className="incident-sticky" aria-label="Incident scene navigation">
        <div className="incident-visual" aria-hidden="true">
          <AnimatePresence initial={false}>
            <motion.div key={id} className="incident-plate"
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .24 }}>
              <DecryptedText className="eyebrow">{agent.name}</DecryptedText>
              <AgentSigil agent={agent} animate /><code>{evidence}</code>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="incident-ticks" role="group" aria-label="Incident steps">
          {incidentSteps.map(([stepId, label], step) => (
            <button key={stepId} type="button" ref={element => { ticks.current[step] = element; }}
              aria-label={label} aria-current={step === index ? 'step' : undefined} onClick={() => choose(step)}
              onKeyDown={event => {
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                event.preventDefault();
                const next = (step + (event.key === 'ArrowRight' ? 1 : incidentSteps.length - 1)) % incidentSteps.length;
                ticks.current[next].focus({ preventScroll: true });
                choose(next);
              }}>{String(step + 1).padStart(2, '0')}</button>
          ))}
        </div>
      </aside>}
    </div>
  </section>;
}
