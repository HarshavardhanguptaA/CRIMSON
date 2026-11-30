import { useState } from 'react';
import { ChoiceTabs } from '../components/ChoiceTabs';
import { fieldDomains, otherLessons } from '../data/fieldNotes';
import { lessons } from '../data/lessons';

const syntax = /(\/\/.*$|"(?:[^"\\]|\\.)*"|\b(?:function|external|require|uint256|address|bool)\b|\b(?:msg\.sender|tx\.origin)\b|\b\d+\b)/g;

function highlight(line) {
  return line.split(syntax).map((fragment, index) => {
    if (index % 2 === 0) return fragment;
    const style = fragment.startsWith('//') ? 'comment'
      : fragment.startsWith('"') ? 'string'
        : /^(msg|tx|\d)/.test(fragment) ? 'value' : 'keyword';
    return <span key={index} className={'syntax-' + style}>{fragment}</span>;
  });
}

export function SolidityExcerpt({ label, lines, highlighted, mode, emphasis, scrollable = false }) {
  return (
    <div className="code-scroll" role="region" aria-label={label} tabIndex={scrollable ? 0 : undefined}>
      <pre><code>
        {lines.map((line, index) => {
          const changed = highlighted.includes(index);
          const offset = emphasis ? line.lastIndexOf(emphasis) : -1;
          return (
            <span key={index} className={'code-line' + (changed ? ' line-' + mode : '')}>
              <span className="line-number" aria-hidden="true">{index + 1}</span>
              <span className="diff-mark" aria-hidden="true">{changed && (mode === 'before' ? '−' : '+')}</span>
              <span className="visually-hidden">{changed && (mode === 'before' ? 'Risk line: ' : 'Changed line: ')}</span>
              <span>{offset < 0 ? highlight(line) : <>{line.slice(0, offset)}<mark>{emphasis}</mark>{line.slice(offset + emphasis.length)}</>}</span>
            </span>
          );
        })}
      </code></pre>
    </div>
  );
}

const sides = [{ value: 'before', label: 'Before' }, { value: 'after', label: 'After' }];

export function CodeFenceLab({ agentId }) {
  const [domain, setDomain] = useState(agentId || 'codefence');
  const [selected, setSelected] = useState(lessons[0].id);
  const [side, setSide] = useState('before');
  const contracts = domain === 'codefence';
  const lesson = contracts ? lessons.find(item => item.id === selected) : otherLessons[domain];

  function comparison() {
    return <div key={domain + selected} className="lesson">
      <div className="review-heading">
        <h3>{lesson.title}</h3>
        {lesson.severity && <span className={'severity ' + lesson.severity.toLowerCase()}>{lesson.severity} severity</span>}
      </div>
      <ChoiceTabs label="Comparison side" options={sides} value={side} onChange={setSide} className="lab-side">
        <div className="comparison" data-side={side} key={side}>
          {sides.map(({ value }, index) => {
            const label = lesson.labels?.[index] || (index ? 'After · Reviewed excerpt' : 'Before · Annotated risk');
            return <div className="code-pane" key={value}>
              <div className="code-pane-header"><strong>{label}</strong><span>{lesson.file}</span></div>
              <SolidityExcerpt label={label} lines={lesson[value]} highlighted={lesson[value + 'Marks']}
                mode={value} emphasis={lesson.emphasis?.[index]} scrollable />
            </div>;
          })}
        </div>
      </ChoiceTabs>
      <div className="lesson-notes">
        <div><h4>Why it matters</h4><p>{lesson.explanation}</p></div>
        <div><h4>Remediation</h4><p>{lesson.remediation}</p></div>
      </div>
    </div>;
  }

  const content = contracts ? <ChoiceTabs label="Contract example"
    options={lessons.map(({ id, title }) => ({ value: id, label: title }))}
    value={selected} onChange={setSelected} className="lab-tabs">{comparison()}</ChoiceTabs> : comparison();
  return <div className="lab glass">
    {agentId ? content : <ChoiceTabs label="Example domain" options={fieldDomains}
      value={domain} onChange={value => { setDomain(value); setSide('before'); }} className="lab-tabs">{content}</ChoiceTabs>}
  </div>;
}

