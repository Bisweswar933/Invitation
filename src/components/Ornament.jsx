export default function Ornament({ light = false }) {
  const c = light ? 'var(--accent-light)' : 'var(--accent)';
  return (
    <svg className="ornament" viewBox="0 0 240 24" aria-hidden="true" role="presentation">
      <line x1="0" y1="12" x2="92" y2="12" stroke={c} strokeWidth="1" />
      <line x1="148" y1="12" x2="240" y2="12" stroke={c} strokeWidth="1" />
      <g fill="none" stroke={c} strokeWidth="1.2" transform="translate(120 12)">
        <circle r="3" fill={c} />
        {[0, 72, 144, 216, 288].map((a) => (<ellipse key={a} rx="3.5" ry="9" transform={`rotate(${a}) translate(0 -9)`} />))}
      </g>
    </svg>
  );
}
