export function GlitchText({ children }) {
  return <span className="glitch-text">{children}<span className="glitch-slice" aria-hidden="true">{children}</span></span>;
}
