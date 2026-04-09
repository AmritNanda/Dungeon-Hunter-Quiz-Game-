import { useState, useEffect } from 'react';
import LogoLetter from './LogoLetter';

export default function SplashScreen({ onStart }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 50); }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(circle at center, #1a0505 0%, #000000 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      fontFamily: "'Oxanium', sans-serif",
      opacity: visible ? 1 : 0,
      transition: "opacity 1.5s ease",
      padding: 20,
      position: "relative",
      overflow: "hidden",
    }}>
      <div className="scanline-container">
        <div className="scanline-beam" />
      </div>

      <div style={{
        marginBottom: 80,
        textAlign: 'center',
        filter: "drop-shadow(0 0 60px rgba(139, 0, 0, 0.4))",
      }}>
        <h1 style={{
          fontSize: "clamp(3rem, 12vw, 5rem)", 
          fontWeight: 900,
          color: "#ffd700",
          letterSpacing: "0.2em",
          margin: "0 0 12px",
          textShadow: "0 0 60px rgba(255, 215, 0, 0.5)",
          textAlign: "center",
          fontFamily: "var(--font-royal-q)",
        }}>DUNGEON HUNTER</h1>

        <div style={{
          fontSize: 14,
          color: "#ffd70044",
          letterSpacing: "1em",
          fontFamily: "var(--font-royal-s)",
          textTransform: "uppercase",
          marginLeft: "1em"
        }}>Ancient Trial Grounds</div>
      </div>

      <div className="glass-panel" style={{
        maxWidth: 540,
        width: "100%",
        padding: "32px",
        textAlign: "center",
        marginBottom: 48,
        position: "relative",
        borderLeft: "4px solid #ffd700",
      }}>
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px",
          fontFamily: "'JetBrains Mono', monospace",
        }}>
          {[
            ["40", "CHAMBERS"],
            ["4", "DEPTHS"],
            ["+1 TO +4", "FATE"],
            ["-0.25 TO -2", "TOLL"],
          ].map(([val, desc], i) => (
            <div key={i} style={{ textAlign: "left", padding: "10px", background: "rgba(255, 215, 0, 0.05)" }}>
              <div style={{ color: "#ffd700", fontSize: 18, fontWeight: 700 }}>{val}</div>
              <div style={{ color: "#ffd70044", fontSize: 10, letterSpacing: "2px" }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onStart}
        className="glass-button"
        style={{
          padding: "18px 48px",
          background: "linear-gradient(135deg, rgba(255,215,0,0.2) 0%, rgba(255,215,0,0.05) 100%)",
          border: "1px solid #ffd70066",
          color: "#ffd700",
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: "4px",
          textTransform: "uppercase",
          cursor: "pointer",
        }}
      >
        <span>Initiate Soul Link</span>
      </button>
    </div>
  );
}
