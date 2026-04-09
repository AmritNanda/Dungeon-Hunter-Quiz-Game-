export default function LogoLetter({ letter, color, isReady }) {
  const bars = letter === "D"
    ? [
        { final: { x:15, y:0,  w:14, h:110, r:4 }, from: { x:-200, y:-100 } }, // Stem
        { final: { x:29, y:0,  w:50, h:14,  r:4 }, from: { x:300,  y:-150 } }, // Top
        { final: { x:29, y:96, w:50, h:14,  r:4 }, from: { x:-100, y:300  } }, // Bottom
        { final: { x:65, y:14, w:14, h:82,  r:4 }, from: { x:250,  y:-200 } }, // Arc bar
      ]
    : [
        { final: { x:10, y:0,  w:14, h:110, r:4 }, from: { x:-300, y:200  } }, // Left
        { final: { x:76, y:0,  w:14, h:110, r:4 }, from: { x:300,  y:-200 } }, // Right
        { final: { x:24, y:48, w:52, h:14,  r:4 }, from: { x:0,    y:400  } }, // Mid
      ];

  return (
    <svg width="100" height="110" viewBox="0 0 100 110" style={{ overflow:"visible" }}>
      {bars.map((b, i) => (
        <rect
          key={i}
          x={b.final.x} y={b.final.y}
          width={b.final.w} height={b.final.h}
          rx={b.final.r}
          fill={color}
          style={{
            transition: isReady
              ? `transform 0.6s cubic-bezier(0.34,1.56,0.64,1) ${i*0.09}s, opacity 0.4s ease ${i*0.09}s`
              : "none",
            transform: isReady ? "translate(0,0)" : `translate(${b.from.x}px, ${b.from.y}px)`,
            opacity: isReady ? 1 : 0,
            transformOrigin: "center",
          }}
        />
      ))}
    </svg>
  );
}
