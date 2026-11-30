import { createContext, useContext, useId } from 'react';
import { motion } from 'motion/react';
import { useAnimations } from '../animations/core/motion.config';

const SelectionId = createContext('');
const slide = { type: 'spring', stiffness: 460, damping: 36, mass: .7 };

export function Selection({ as: Element = 'div', className = '', axis, children, ...props }) {
  const id = useId();
  return (
    <SelectionId.Provider value={id}>
      <Element {...props} data-axis={axis} className={['selection', className].filter(Boolean).join(' ')}>{children}</Element>
    </SelectionId.Provider>
  );
}

export function SelectionOption({ as: Element = 'button', active, className = '', children, ...props }) {
  const id = useContext(SelectionId);
  const animated = useAnimations();
  return (
    <Element {...props} className={['selection-option', className].filter(Boolean).join(' ')} data-selected={active || undefined}>
      {active && (animated
        ? <motion.span aria-hidden="true" className="selection-indicator" layoutId={id} transition={slide} initial={false} />
        : <span aria-hidden="true" className="selection-indicator" />)}
      {children}
    </Element>
  );
}
