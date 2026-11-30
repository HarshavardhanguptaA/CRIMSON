import { useId } from 'react';
import { GlassOption, GlassSelection } from './GlassSelection';

export function ChoiceTabs({ label, options, value, onChange, children, className = '' }) {
  const id = useId();
  const current = options.findIndex(option => option.value === value);
  return <>
    <GlassSelection className={className} role="tablist" aria-label={label}>
      {options.map((option, index) => <GlassOption key={option.value} id={id + '-' + index} type="button"
        role="tab" active={index === current} tabIndex={index === current ? 0 : -1}
        aria-selected={index === current} aria-controls={id + '-panel'}
        onClick={() => onChange(option.value)} onKeyDown={event => {
          const offsets = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 };
          if (!(event.key in offsets) && !['Home', 'End'].includes(event.key)) return;
          event.preventDefault();
          const next = event.key === 'Home' ? 0 : event.key === 'End' ? options.length - 1
            : (index + offsets[event.key] + options.length) % options.length;
          onChange(options[next].value);
          document.getElementById(id + '-' + next)?.focus();
        }}>{option.label}</GlassOption>)}
    </GlassSelection>
    {children && <div className="choice-panel" id={id + '-panel'} role="tabpanel" aria-labelledby={id + '-' + current}>{children}</div>}
  </>;
}
