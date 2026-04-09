import { useState, useEffect } from 'react';

/**
 * RulesScreen Reversion
 * - Restores detailed structural information
 * - Restores manual start button
 */
export default function RulesScreen({ onBegin }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="noise-bg" style={{
      minHeight: "100vh",
      background: "#000005",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      fontFamily: "'Oxanium', sans-serif",
      opacity: visible ? 1 : 0,
      transition: "opacity 1s ease",
      padding: "40px 20px",
      position: "relative",
      overflow: "hidden",
    }}>
      <div className="glass-dark" style={{
        maxWidth: 720,
        width: "100%",
        padding: "48px",
        position: "relative",
        zIndex: 1,
        border: "1px solid rgba(255, 215, 0, 0.1)",
        boxShadow: "0 0 100px rgba(0,0,0,1), 0 0 40px rgba(255, 215, 0, 0.05)",
      }}>
        <div style={{ 
          borderLeft: "4px solid #ffd700", 
          paddingLeft: 24, 
          marginBottom: 40,
        }}>
          <h2 style={{ fontSize: 12, letterSpacing: "0.6em", color: "#ffd70088", fontWeight: 400, margin: 0 }}>HUNTER'S DECREE</h2>
          <h1 style={{ fontSize: 32, fontWeight: 800, color: "#fff", letterSpacing: "0.1em", marginTop: 8, fontFamily: "var(--font-royal-q)" }}>TRIAL PARAMETERS</h1>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginBottom: 48 }}>
          <section>
            <h3 style={{ fontSize: 10, color: "#ffd70066", letterSpacing: "2px", marginBottom: 16 }}>&gt; DUNGEON_STRUCTURE</h3>
            <ul style={{ listStyle: "none", padding: 0, fontSize: 14, color: "#ccc", lineHeight: "1.8" }}>
              <li>• <span style={{ color: "#fff" }}>40 Evaluation Chambers</span> total</li>
              <li>• Distributed across <span style={{ color: "#fff" }}>4 Depths</span></li>
            </ul>
          </section>

          <section>
            <h3 style={{ fontSize: 10, color: "#ffd70066", letterSpacing: "2px", marginBottom: 16 }}>&gt; THE_TOLL_OF_FATE</h3>
            <ul style={{ listStyle: "none", padding: 0, fontSize: 14, color: "#ccc", lineHeight: "1.8" }}>
              <li>• <span style={{ color: "#00ff88" }}>SUCCESS: +1 to +5</span> units</li>
              <li>• <span style={{ color: "#ff3344" }}>FAILURE: -0.25 to -2</span> penalty</li>
            </ul>
          </section>
        </div>

        <button
          onClick={onBegin}
          style={{
            width: "100%",
            padding: "20px",
            background: "linear-gradient(90deg, #ffd70000, #ffd70011, #ffd70000)",
            border: "1px solid #ffd70044",
            color: "#ffd700",
            fontFamily: "'Oxanium', sans-serif",
            fontSize: 16, fontWeight: 800,
            letterSpacing: "0.2em",
            cursor: "pointer",
            textTransform: "uppercase"
          }}
        >
          Enter the Depths
        </button>
      </div>
    </div>
  );
}
