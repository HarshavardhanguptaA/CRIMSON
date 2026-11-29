import { forwardRef } from 'react';

export const FallingText = forwardRef(function FallingText({ children, ...props }, ref) {
  return <span ref={ref} className="kinetic-text" {...props}>{children}</span>;
});

export const fallingWords = { yPercent: -125, rotation: -7, transformOrigin: 'left bottom', stagger: 0.078 };
