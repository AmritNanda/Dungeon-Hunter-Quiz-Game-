import { useEffect, useState } from "react";

/**
 * LevelTransition Component
 * - Displays a 'King's Treasure Wall' (Gold/Livery)
 * - Slides up from bottom, holds for 3s, then rolls up.
 */
export default function LevelTransition({ level, onDone }) {
  const [phase, setPhase] = useState("sliding-in");

  useEffect(() => {
    // Animation Timeline:
    // 0.0s: Start Slide In
    // 0.8s: Visible (Announce Level)
    // 3.8s: Start Slide Out (Roll Up)
    // 4.5s: Complete & Callback (Unmount)
    
    const t1 = setTimeout(() => setPhase("visible"), 800);
    const t2 = setTimeout(() => setPhase("sliding-out"), 3800);
    const t3 = setTimeout(() => {
      onDone();
    }, 4500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []); // Run once on mount to avoid parent re-render resets

  // Map level digits to descriptive themes
  const levelThemes = [
    "THE AWAKENING",
    "THE COBALT VAULT",
    "THE SILVER HALLS",
    "THE GOLDEN SANCTUM",
    "DIVINE TRANSCENDENCE"
  ];

  return (
    <div 
      className={`treasure-wall-overlay ${phase}`}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10000,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #150f05 0%, #000 100%)",
        border: "12px double #d4af37",
        boxShadow: "inset 0 0 100px rgba(0,0,0,0.9), 0 0 50px #000",
        transform: phase === "sliding-in" ? "translateY(120%)" : 
                   phase === "sliding-out" ? "translateY(-120%)" : "translateY(0%)",
        transition: "transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
        overflow: "hidden"
      }}
    >
      {/* Ornate Inner Frame */}
      <div style={{
        position: "absolute",
        inset: "30px",
        border: "4px solid #d4af37",
        borderImage: "linear-gradient(45deg, #d4af37, #fff, #d4af37) 1",
        pointerEvents: "none",
        opacity: 0.8
      }} />

      {/* Royal Crest / Icon */}
      <div style={{ 
        fontSize: "6rem", 
        marginBottom: "1rem", 
        filter: "drop-shadow(0 0 30px #ffcc33)",
        animation: "pulse 2s infinite alternate"
      }}>
        {level === 4 ? "🔱" : "🛡️"}
      </div>

      <h1 
        className="royal-text-texture text-tier-4"
        style={{ 
          fontSize: "clamp(3rem, 12vw, 7rem)", 
          margin: 0,
          textTransform: "uppercase",
          letterSpacing: "20px",
          textAlign: "center",
          fontFamily: "var(--font-royal-q)"
        }}
      >
        Level {level}
      </h1>

      <div style={{ 
        marginTop: "2rem", 
        color: "#ffcc33", 
        fontFamily: "var(--font-royal-a)",
        fontSize: "1.8rem", 
        letterSpacing: "6px",
        textShadow: "0 0 15px rgba(255,204,51,0.6)",
        opacity: phase === "visible" ? 1 : 0,
        transition: "opacity 0.5s ease"
      }}>
        {levelThemes[level] || "THE KING'S HALL"}
      </div>

      {/* Gem-Studded Corners */}
      {[ { t: 0, l: 0 }, { t: 0, r: 0 }, { b: 0, l: 0 }, { b: 0, r: 0 } ].map((pos, i) => (
        <div key={i} style={{ 
          position: "absolute", 
          width: 45, height: 45, 
          background: "linear-gradient(45deg, #ffcc33, #fff)",
          border: "4px solid #fff",
          transform: "rotate(45deg)",
          ...pos,
          margin: "10px",
          boxShadow: "0 0 25px #ffcc33"
        }} />
      ))}
    </div>
  );
}
