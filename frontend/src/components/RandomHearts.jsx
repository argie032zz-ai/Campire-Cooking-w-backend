// Generated once at module load — never during render
const HEARTS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  top: Math.random() * 100,
  size: 20 + Math.random() * 45,
  rotation: (Math.random() - 0.5) * 30,
  opacity: 0.15 + Math.random() * 0.35,
}));

function RandomHearts() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {HEARTS.map(({ id, left, top, size, rotation, opacity }) => (
        <svg
          key={id}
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
          {/* Heart */}
          <path
            d="M50 85 C20 65 10 45 10 30 C10 15 25 10 35 10 C42 10 48 15 50 20 C52 15 58 10 65 10 C75 10 90 15 90 30 C90 45 80 65 50 85 Z"
            fill="#e11d48"
          />
          {/* Flower stem */}
          <path
            d="M50 55 C50 65 48 72 45 78"
            stroke="#16a34a"
            strokeWidth="2.5"
            fill="none"
          />
          {/* Leaf */}
          <path
            d="M48 65 C42 62 38 58 36 54 C42 55 46 58 48 62 Z"
            fill="#22c55e"
          />
          {/* Flower petals */}
          <circle cx="45" cy="52" r="4" fill="#fbbf24" />
          <circle cx="41" cy="48" r="3.5" fill="#f59e0b" />
          <circle cx="49" cy="48" r="3.5" fill="#f59e0b" />
          <circle cx="43" cy="44" r="3.5" fill="#fbbf24" />
          <circle cx="47" cy="44" r="3.5" fill="#f59e0b" />
          {/* Flower center */}
          <circle cx="45" cy="48" r="2.5" fill="#fef3c7" />
        </svg>
      ))}
    </div>
  );
}

export default RandomHearts;
