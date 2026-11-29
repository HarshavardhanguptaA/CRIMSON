import { useState } from 'react';
import { GlassOption, GlassSelection } from '../components/GlassSelection';

const lessons = [
  {
    id: 'reentrancy',
    title: 'Reentrancy',
    file: 'Vault.sol',
    severity: 'High',
    before: [
      'function withdraw() external {',
      '    uint256 amount = balances[msg.sender];',
      '    require(amount != 0, "Empty balance");',
      '    // External call happens here.',
      '    balances[msg.sender] = 0;',
      '}',
    ],
    beforeMarks: [3, 4],
    after: [
      'function withdraw() external {',
      '    uint256 amount = balances[msg.sender];',
      '    require(amount != 0, "Empty balance");',
      '    balances[msg.sender] = 0;',
      '    (bool ok, ) = msg.sender.call{value: amount}("");',
      '    require(ok, "Transfer failed");',
      '}',
    ],
    afterMarks: [3, 4, 5],
    explanation: 'An external call transfers control before the balance is cleared. A callback could re-enter the contract while that balance is still available.',
    remediation: 'Apply checks-effects-interactions. Clear the balance before the call and revert if the transfer fails so the balance change is rolled back.',
  },
  {
    id: 'origin',
    title: 'tx.origin misuse',
    file: 'TreasuryConfig.sol',
    severity: 'High',
    before: [
      'function setTreasury(address next) external {',
      '    // Owner check reads tx.origin.',
      '    require(next != address(0), "Invalid address");',
      '    treasury = next;',
      '}',
    ],
    beforeMarks: [1],
    after: [
      'function setTreasury(address next) external {',
      '    require(msg.sender == owner, "Not owner");',
      '    require(next != address(0), "Invalid address");',
      '    treasury = next;',
      '}',
    ],
    afterMarks: [1],
    explanation: 'tx.origin identifies who started the transaction. It stays the same when another contract forwards a call, so it cannot establish who called this function.',
    remediation: 'For this owner model, check msg.sender against the stored owner. A contract wallet acting as owner can then call directly.',
  },
  {
    id: 'external-calls',
    title: 'Unchecked external calls',
    file: 'Refunds.sol',
    severity: 'Medium',
    before: [
      'function claimRefund() external {',
      '    uint256 amount = refunds[msg.sender];',
      '    require(amount != 0, "No refund");',
      '    refunds[msg.sender] = 0;',
      '    // Transfer success flag is ignored.',
      '}',
    ],
    beforeMarks: [4],
    after: [
      'function claimRefund() external {',
      '    uint256 amount = refunds[msg.sender];',
      '    require(amount != 0, "No refund");',
      '    refunds[msg.sender] = 0;',
      '    (bool ok, ) = msg.sender.call{value: amount}("");',
      '    require(ok, "Refund failed");',
      '}',
    ],
    afterMarks: [4, 5],
    explanation: 'A low-level call can return false and let execution continue. The recorded refund can disappear even though the transfer failed.',
    remediation: 'Check the success flag and revert on failure. The revert restores the pending refund so it can be claimed again.',
  },
  {
    id: 'access-control',
    title: 'Access control',
    file: 'ProtocolConfig.sol',
    severity: 'High',
    before: [
      'function setPaused(bool next) external {',
      '    // Caller permission is never checked.',
      '    // Privileged pause state is changed here.',
      '}',
    ],
    beforeMarks: [1, 2],
    after: [
      'function setPaused(bool next) external {',
      '    require(msg.sender == pauseAdmin, "Forbidden");',
      '    paused = next;',
      '}',
    ],
    afterMarks: [1],
    explanation: 'A pause setter controls whether protocol operations can run. Without a caller check, any account can change that state.',
    remediation: 'Restrict the setter to the configured pause administrator. Test that authorised calls succeed and unauthorised calls revert.',
  },
];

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

export function SolidityExcerpt({ label, lines, highlighted, mode, scrollable = false }) {
  return (
    <div className="code-scroll" role="region" aria-label={label} tabIndex={scrollable ? 0 : undefined}>
      <pre><code>
        {lines.map((line, index) => {
          const changed = highlighted.includes(index);
          return (
            <span key={index} className={'code-line' + (changed ? ' line-' + mode : '')}>
              <span className="line-number" aria-hidden="true">{index + 1}</span>
              <span className="diff-mark" aria-hidden="true">{changed && (mode === 'before' ? '−' : '+')}</span>
              <span className="visually-hidden">{changed && (mode === 'before' ? 'Risk line: ' : 'Changed line: ')}</span>
              <span>{highlight(line)}</span>
            </span>
          );
        })}
      </code></pre>
    </div>
  );
}

export function CodeFenceLab() {
  const [selected, setSelected] = useState(0);
  const lesson = lessons[selected];

  return (
    <div className="lab glass">
      <div className="lab-top">
        <strong>Solidity examples</strong>
        <span>Educational demo · No live scanning</span>
      </div>
      <GlassSelection className="lesson-controls" role="group" aria-label="Choose a vulnerability example">
        {lessons.map(({ id, title }, index) => (
          <GlassOption key={id} type="button" active={selected === index}
            aria-pressed={selected === index} onClick={() => setSelected(index)}>{title}</GlassOption>
        ))}
      </GlassSelection>
      <div key={lesson.id} className="lesson">
        <div className="review-heading">
          <h3>{lesson.title}</h3>
          <span className={'severity ' + lesson.severity.toLowerCase()}>{lesson.severity} severity</span>
        </div>
        <div className="comparison">
          <div className="code-pane">
            <div className="code-pane-header"><strong>Before · Annotated risk</strong><span>{lesson.file}</span></div>
            <SolidityExcerpt label="Before excerpt" lines={lesson.before} highlighted={lesson.beforeMarks} mode="before" scrollable />
          </div>
          <div className="code-pane">
            <div className="code-pane-header"><strong>After · Reviewed excerpt</strong><span>{lesson.file}</span></div>
            <SolidityExcerpt label="After excerpt" lines={lesson.after} highlighted={lesson.afterMarks} mode="after" scrollable />
          </div>
        </div>
        <div className="lesson-notes">
          <div><h4>Why it matters</h4><p>{lesson.explanation}</p></div>
          <div><h4>Remediation</h4><p>{lesson.remediation}</p></div>
        </div>
      </div>
    </div>
  );
}

