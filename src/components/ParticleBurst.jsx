import { useState, useEffect } from 'react';

export default function ParticleBurst({ x, y, color, onDone }) {
  const [particles] = useState(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      angle: (i / 20) * Math.PI * 2 + Math.random() * 0.3,
      speed: 60 + Math.random() * 80,
      size: 3 + Math.random() * 5,
      opacity: 0.8 + Math.random() * 0.2,
    }))
  );

  useEffect(() => {
    const t = setTimeout(onDone, 900);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div style={{ position: "fixed", left: x, top: y, pointerEvents: "none", zIndex: 9999 }}>
      {particles.map(p => (
        <div key={p.id} style={{
          position: "absolute",
          width: p.size, height: p.size,
          borderRadius: "50%",
          background: color,
          animation: `particleFly 0.8s ease-out forwards`,
          "--tx": `${Math.cos(p.angle) * p.speed}px`,
          "--ty": `${Math.sin(p.angle) * p.speed}px`,
          "--op": p.opacity,
          left: -p.size / 2, top: -p.size / 2,
        }} />
      ))}
    </div>
  );
}
