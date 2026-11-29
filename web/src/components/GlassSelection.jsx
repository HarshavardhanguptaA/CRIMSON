import { createContext, useContext, useId } from 'react';
import { motion } from 'motion/react';
import { useAnimations } from '../animations/core/motion.config';

const SelectionId = createContext('');
const slide = { type: 'spring', stiffness: 460, damping: 36, mass: 0.7 };

export function GlassSelection({ as: Element = 'div', className = '', children, ...props }) {
  const id = useId();
  return (
    <SelectionId.Provider value={id}>
      <Element {...props} className={'glass-selection ' + className}>{children}</Element>
    </SelectionId.Provider>
  );
}

export function GlassOption({ as: Element = 'button', active, children, ...props }) {
  const id = useContext(SelectionId);
  const animated = useAnimations();
  return (
    <Element {...props} className="glass-option" data-selected={active ? '' : undefined}>
      {active && (animated
        ? <motion.span aria-hidden="true" className="glass-indicator" layoutId={id} transition={slide} initial={false} />
        : <span aria-hidden="true" className="glass-indicator" />)}
      <span className="glass-option-label">{children}</span>
    </Element>
  );
}
