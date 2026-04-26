import { useState, useRef, useEffect } from "react";
import dungeonVideo from "../assets/video/dungeon_bg.mp4";
import doorSoundAsset from "../assets/audio/sfx/dungeon_door.mp3";
import { stopMusic, playRevealWhoosh } from "../utils/audio";

export default function DungeonEntryScreen({ onEnter, onDecline }) {
  const doorAudioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const [revealStage, setRevealStage] = useState(0);

  useEffect(() => {
    // Init AudioContext for synthesized UI sounds
    try {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) { /* silent */ }

    stopMusic();
    
    // Staggered reveal for anime-style impact with whoosh sounds
    const timers = [
      setTimeout(() => { setRevealStage(1); playRevealWhoosh(audioCtxRef.current); }, 500),
      setTimeout(() => { setRevealStage(2); playRevealWhoosh(audioCtxRef.current); }, 1100),
      setTimeout(() => { setRevealStage(3); playRevealWhoosh(audioCtxRef.current); }, 1700),
      setTimeout(() => { setRevealStage(4); playRevealWhoosh(audioCtxRef.current); }, 2300),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleEnter = () => {
    if (doorAudioRef.current) {
      doorAudioRef.current.play().catch(e => console.warn("Audio play failed:", e));
    }
    setTimeout(() => {
      onEnter();
    }, 2000);
  };

  return (
    <div 
      className="dungeon-entry-wrapper"
      style={{
        position: "fixed", inset: 0,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        zIndex: 5000,
        backgroundColor: "#000",
        color: "#fff",
        fontFamily: "var(--font-royal-q)",
        overflow: "hidden"
      }}
    >
      <video 
        src={dungeonVideo}
        autoPlay loop muted playsInline
        style={{
          position: "absolute", inset: 0,
          width: "100%", height: "100%",
          objectFit: "cover", zIndex: -1,
          filter: "brightness(0.2) contrast(1.4) blur(1px)"
        }}
      />

      {/* GLITCH OVERLAY BACKGROUND */}
      <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.8) 100%)",
          zIndex: 0
      }} />

      <div 
        className="dungeon-entry-card"
        style={{
          position: "relative",
          zIndex: 1,
          padding: "4rem",
          borderRadius: "4px",
          textAlign: "center",
          maxWidth: "720px",
          width: "90%",
          background: "rgba(10, 5, 5, 0.95)",
          border: "1px solid #ffd70033",
          boxShadow: "0 0 100px rgba(0, 0, 0, 1)",
          backdropFilter: "blur(20px)",
          display: "flex",
          flexDirection: "column",
          gap: "2.5rem",
          opacity: revealStage >= 1 ? 1 : 0,
          transform: `translateY(${revealStage >= 1 ? 0 : 20}px)`,
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)"
        }}
      >
        <div style={{ position: "relative" }}>
           <h1 style={{ 
              color: "#ffd700", 
              fontSize: "clamp(2rem, 8vw, 3.8rem)", 
              margin: 0, 
              textShadow: "0 0 40px rgba(255, 215, 0, 0.4)",
              fontFamily: "var(--font-royal-q)",
              letterSpacing: "8px"
           }}>THE FORBIDDEN DEPTHS</h1>
           <div style={{
              height: 1, width: "100%",
              background: "linear-gradient(90deg, transparent, #ffd70088, transparent)",
              marginTop: 10
           }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
           {[
               { rule: "10 ARCHIVAL CHAMBERS", desc: "THE FINAL TRIAL REMAINING", stage: 2 },
               { rule: "+5.00 SOUL POWER", desc: "PROSPERITY OF THE ASCENDANT", stage: 3 },
               { rule: "-2.00 LIFE FORCE", desc: "THE TOLL OF FATE", stage: 4 },
           ].map((r, i) => (
             <div key={i} style={{
                opacity: revealStage >= r.stage ? 1 : 0,
                transform: `translateX(${revealStage >= r.stage ? 0 : -30}px)`,
                transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                textAlign: "left",
                padding: "1rem",
                borderLeft: "3px solid #ff3333",
                background: "rgba(255, 255, 255, 0.02)"
             }}>
                <div style={{ color: "#ffd700", fontWeight: 900, fontSize: "1.2rem", letterSpacing: "2px" }}>{r.rule}</div>
                <div style={{ color: "#fff", opacity: 0.4, fontSize: "0.8rem", letterSpacing: "4px", marginTop: 4 }}>{r.desc}</div>
             </div>
           ))}
        </div>

        <div style={{ 
            display: "flex", gap: "2rem", justifyContent: "center",
            opacity: revealStage >= 4 ? 1 : 0,
            transition: "opacity 1s ease 0.5s" 
        }}>
          <button 
            onClick={handleEnter}
            style={{ 
                padding: "1.2rem 3rem", fontSize: "1.2rem",
                background: "linear-gradient(135deg, #ffd700 0%, #b8860b 100%)",
                color: "#000", border: "none", fontWeight: 900,
                cursor: "pointer", fontFamily: "var(--font-royal-q)",
                letterSpacing: "4px", boxShadow: "0 0 30px rgba(255, 215, 0, 0.2)"
            }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 50px rgba(255, 215, 0, 0.5)"}
            onMouseLeave={e => e.currentTarget.style.boxShadow = "0 0 30px rgba(255, 215, 0, 0.2)"}
          >
            INITIATE_ASCENSION
          </button>
          <button 
            onClick={onDecline}
            style={{ 
                padding: "1.2rem 3rem", fontSize: "1.2rem",
                background: "transparent",
                color: "#ffd700", border: "1px solid #ffd70044", fontWeight: 700,
                cursor: "pointer", fontFamily: "var(--font-royal-q)",
                letterSpacing: "4px"
            }}
          >
            RETURN_TO_STABILITY
          </button>
        </div>
      </div>

      <audio ref={doorAudioRef} src={doorSoundAsset} />
    </div>
  );
}
