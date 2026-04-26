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

        <div style={{ display: "flex", flexDirection: "column", gap: 32, marginBottom: 48 }}>
          <section>
            <h3 style={{ fontSize: 10, color: "#ffd70066", letterSpacing: "2px", marginBottom: 16 }}>&gt; DUNGEON_STRUCTURE</h3>
            <ul style={{ listStyle: "none", padding: 0, fontSize: 14, color: "#ccc", lineHeight: "1.8" }}>
              <li>• <span style={{ color: "#fff" }}>40 Evaluation Chambers</span> across <span style={{ color: "#fff" }}>4 Depths</span></li>
              <li>• Each Depth has <span style={{ color: "#fff" }}>10 Chambers</span> with increasing stakes</li>
              <li>• A <span style={{ color: "#ff3344" }}>Secret Dungeon</span> may await the worthy</li>
            </ul>
          </section>

          <section>
            <h3 style={{ fontSize: 10, color: "#ffd70066", letterSpacing: "2px", marginBottom: 16 }}>&gt; SOUL_POWER_PER_DEPTH</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {[
                { name: "DEPTH I — AWAKENING", correct: "+1.00", wrong: "-0.25", color: "#00e5ff" },
                { name: "DEPTH II — ASCENDING", correct: "+2.00", wrong: "-0.50", color: "#00ff99" },
                { name: "DEPTH III — TRANSCENDING", correct: "+3.00", wrong: "-1.00", color: "#ffaa00" },
                { name: "DEPTH IV — OMEGA", correct: "+4.00", wrong: "-2.00", color: "#ff0066" },
                { name: "SECRET DUNGEON", correct: "+5.00", wrong: "-2.00", color: "#ffd700" },
              ].map((d, i) => (
                <div key={i} style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto auto",
                  gap: 16,
                  padding: "10px 14px",
                  background: i === 4 ? "rgba(255, 215, 0, 0.05)" : "rgba(255,255,255,0.02)",
                  borderLeft: `3px solid ${d.color}`,
                  borderRadius: "0 4px 4px 0",
                  alignItems: "center",
                  fontSize: 13,
                }}>
                  <span style={{ color: d.color, fontWeight: 700, letterSpacing: "1px", fontSize: 11 }}>{d.name}</span>
                  <span style={{ color: "#00ff88", fontWeight: 800, fontFamily: "var(--font-royal-q)", fontSize: 14 }}>{d.correct}</span>
                  <span style={{ color: "#ff3344", fontWeight: 800, fontFamily: "var(--font-royal-q)", fontSize: 14 }}>{d.wrong}</span>
                </div>
              ))}
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto auto", gap: 16, padding: "4px 14px" }}>
                <span style={{ fontSize: 9, color: "#ffd70044", letterSpacing: "2px" }}></span>
                <span style={{ fontSize: 9, color: "#00ff8866", letterSpacing: "1px" }}>CORRECT</span>
                <span style={{ fontSize: 9, color: "#ff334466", letterSpacing: "1px" }}>WRONG</span>
              </div>
            </div>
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
