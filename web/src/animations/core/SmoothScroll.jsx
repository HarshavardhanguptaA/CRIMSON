export function scrollToPosition(target, smooth = true) {
  const behavior = smooth ? 'smooth' : 'instant';
  if (typeof target === 'number') window.scrollTo({ top: target, behavior });
  else target.scrollIntoView({ behavior });
}
