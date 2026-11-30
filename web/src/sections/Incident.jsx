import { useEffect, useRef, useState } from 'react';
import { DecryptedText, MaskReveal, PinnedSection, scrollToPosition, responsiveSurface } from '../animations';
import { gsap, useGSAP } from '../animations/core/gsap.config';
import { useAnimations } from '../animations/core/motion.config';
import { useTypographyReady } from '../animations/hooks/useTypographyReady';
import { splitText } from '../animations/typography/SplitText';
import { AgentSigil } from '../components/AgentSigil';
import { agents } from '../data/agents';
import { incidentSteps } from '../data/incident';
import { SectionLink } from '../routing';

const incidentDistance = () => window.innerHeight * 2;

function IncidentIntro() {
  const ref = useRef(null);
  const enabled = useAnimations();
  const fontsReady = useTypographyReady();
  useGSAP(() => {
    if (!enabled || !fontsReady) return;
    const split = splitText(ref.current, 'words', {
      mask: false,
      onSplit: instance => gsap.from(instance.words, { color: 'var(--c-text-3)', stagger: .06,
        scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'center 45%', scrub: true } }),
    });
    return () => split.revert();
  }, { scope: ref, dependencies: [enabled, fontsReady], revertOnUpdate: true });
  return <p ref={ref} className="lead">A single incident can move from an inbox to a repository to the network. Each step needs a different kind of attention.</p>;
}

export default function Incident({ route }) {
  const [index, setIndex] = useState(0);
  const trigger = useRef(null);
  const wanted = incidentSteps.findIndex(step => route === '/incident/' + step[0]);
  const enabled = useAnimations();
  useEffect(() => {
    if (wanted < 0) return;
    setIndex(wanted);
    const frame = requestAnimationFrame(() => {
      const pin = trigger.current;
      if (pin) {
        scrollToPosition(pin.start + (pin.end - pin.start) * wanted / 7, false);
      } else {
        const step = document.getElementById('step-' + incidentSteps[wanted][0]);
        step?.focus({ preventScroll: true });
        step?.scrollIntoView({ behavior: 'instant' });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [wanted, enabled]);

  function choose(next) {
    setIndex(next);
    const pin = trigger.current;
    if (pin) scrollToPosition(pin.start + (pin.end - pin.start) * next / 7, false);
  }
  const [id, title, evidence, explanation] = incidentSteps[index];
  const agent = agents.find(item => item.id === id);

  return <section id="incident" className="section wrap incident" tabIndex={-1} data-light="30 50 .65" data-thread-anchor>
    <MaskReveal>One attack rarely stays in one place.</MaskReveal>
    <IncidentIntro />
    <p className="eyebrow">Illustrative scenario. Nothing here is scanner output.</p>
    <SectionLink className="feature-link" section="agents">Skip story</SectionLink>
    {enabled && <PinnedSection className="incident-pin" distance={incidentDistance} triggerRef={trigger}
      onProgress={progress => setIndex(Math.round(progress * 7))}>
      <div className="incident-stage">
        <div key={id}>
          <DecryptedText className="eyebrow">{agent.name}</DecryptedText>
          <MaskReveal as="h3" variant="chars" immediate>{title}</MaskReveal>
          <p>{explanation}</p>
        </div>
        <div key={'lens-' + id} className="glass lens incident-evidence" {...responsiveSurface}>
          <AgentSigil agent={agent} animate /><code>{evidence}</code>
        </div>
      </div>
      <div className="incident-ticks" role="group" aria-label="Incident steps">
        {incidentSteps.map(([key, label], step) => <button key={key} type="button" aria-label={label} aria-pressed={step === index}
          onClick={() => choose(step)} onKeyDown={event => {
            if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
            event.preventDefault();
            const next = (step + (event.key === 'ArrowRight' ? 1 : 7)) % 8;
            choose(next);
            event.currentTarget.parentElement.children[next].focus({ preventScroll: true });
          }}><span aria-hidden="true">{String(step + 1).padStart(2, '0')}</span></button>)}
      </div>
    </PinnedSection>}
    <ol className="incident-static">
      {incidentSteps.map(([stepId, stepTitle, artifact, summary]) => <li key={stepId} id={'step-' + stepId} tabIndex={-1}>
        <p className="eyebrow">{agents.find(item => item.id === stepId).name}</p>
        <h3>{stepTitle}</h3><code>{artifact}</code><p>{summary}</p>
      </li>)}
    </ol>
  </section>;
}
