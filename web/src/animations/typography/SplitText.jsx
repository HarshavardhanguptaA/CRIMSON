import { SplitText } from '../core/gsap.config';

export function splitText(target, type, options = {}) {
  const units = type.split(',');
  return SplitText.create(target, {
    type,
    mask: units[0],
    wordsClass: 'kinetic-word',
    charsClass: 'kinetic-char',
    linesClass: 'kinetic-line',
    aria: 'auto',
    ...options,
  });
}
