// Generated once at module load — never during render
const SANTAS = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  top: Math.random() * 100,
  size: 25 + Math.random() * 45,
  rotation: (Math.random() - 0.5) * 20,
  opacity: 0.15 + Math.random() * 0.35,
}));

const SNOWFLAKES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  top: Math.random() * 100,
  size: 20 + Math.random() * 50,
  rotation: Math.random() * 360,
  opacity: 0.2 + Math.random() * 0.4,
}));

function RandomWinter() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {SANTAS.map(({ id, left, top, size, rotation, opacity }) => (
        <svg
          key={`santa-${id}`}
          className="absolute"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size,
            height: size,
            opacity,
            transform: `rotate(${rotation}deg)`,
          }}
          viewBox="0 0 100 100"
        >
          <path d="M30 35 C30 15 70 15 70 35 L75 30 C80 10 20 10 25 30 Z" fill="#dc2626" />
          <ellipse cx="50" cy="35" rx="25" ry="6" fill="#fef2f2" />
          <circle cx="75" cy="28" r="6" fill="#fef2f2" />
          <ellipse cx="50" cy="50" rx="18" ry="16" fill="#fde68a" />
          <circle cx="43" cy="47" r="2.5" fill="#1e293b" />
          <circle cx="57" cy="47" r="2.5" fill="#1e293b" />
          <circle cx="50" cy="53" r="3" fill="#fca5a5" />
          <path d="M32 55 C30 75 70 75 68 55 C65 70 35 70 32 55 Z" fill="#fef2f2" />
          <ellipse cx="50" cy="68" rx="16" ry="12" fill="#fef2f2" />
          <path d="M40 57 C45 62 55 62 60 57 C55 60 45 60 40 57 Z" fill="#f9fafb" />
        </svg>
      ))}
      {SNOWFLAKES.map(({ id, left, top, size, rotation, opacity }) => (
        <svg
          key={`flake-${id}`}
          className="absolute"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size,
            height: size,
            opacity,
            transform: `rotate(${rotation}deg)`,
          }}
          viewBox="0 0 100 100"
        >
          <line x1="50" y1="10" x2="50" y2="90" stroke="#93c5fd" strokeWidth="3" />
          <line x1="50" y1="10" x2="50" y2="90" stroke="#93c5fd" strokeWidth="3" transform="rotate(60 50 50)" />
          <line x1="50" y1="10" x2="50" y2="90" stroke="#93c5fd" strokeWidth="3" transform="rotate(120 50 50)" />
          {[0, 60, 120].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 50 50)`}>
              <line x1="50" y1="25" x2="40" y2="18" stroke="#60a5fa" strokeWidth="2" />
              <line x1="50" y1="25" x2="60" y2="18" stroke="#60a5fa" strokeWidth="2" />
              <line x1="50" y1="75" x2="40" y2="82" stroke="#60a5fa" strokeWidth="2" />
              <line x1="50" y1="75" x2="60" y2="82" stroke="#60a5fa" strokeWidth="2" />
            </g>
          ))}
          <circle cx="50" cy="50" r="4" fill="#93c5fd" />
        </svg>
      ))}
    </div>
  );
}

export default RandomWinter;   