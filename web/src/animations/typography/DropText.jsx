export function DropText({ lines }) {
  return (
    <h1 aria-label={lines.join(' ')} className="drop-heading">
      {lines.map(line => (
        <span key={line} className="drop-line" data-hero-line aria-hidden="true">{line}</span>
      ))}
    </h1>
  );
}
