import { useState, useEffect, useRef } from 'react';
import finalScoreVideo from '../assets/video/final-score-screen.mp4';
import { playOrchestralWin } from '../utils/audio';

// --- SPEEDOMETER COMPONENT ---
function Speedometer({ pct, color, stage }) {
  const [animatedPct, setAnimatedPct] = useState(0);

  useEffect(() => {
    let startTime = performance.now();
    const dur = 2000;
    
    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / dur, 1);
      const ease = 1 - Math.pow(1 - progress, 4); // easeOutQuart
      setAnimatedPct(ease * pct);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [pct]);

  const radius = 120;
  const strokeW = 16;
  const circumference = Math.PI * radius;
  const offset = circumference - (animatedPct / 100) * circumference;
  const rotation = -90 + (animatedPct / 100) * 180;

  return (
    <div 
      className={stage === 'CRACKING' ? 'animate-meter-shake' : ''}
      style={{ position: 'relative', width: radius * 2 + strokeW * 2, height: radius + strokeW * 2, margin: '0 auto', display: 'flex', justifyContent: 'center' }}
    >
      <svg width={radius * 2 + strokeW * 2} height={radius + strokeW * 2} style={{ overflow: 'visible' }}>
        <defs>
          <filter id="neonGlow">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        
        <path
          d={`M ${strokeW} ${radius + strokeW} a ${radius} ${radius} 0 0 1 ${radius * 2} 0`}
          fill="none"
          stroke="rgba(255,215,0,0.05)"
          strokeWidth={strokeW}
          strokeLinecap="round"
        />
        
        <path
          d={`M ${strokeW} ${radius + strokeW} a ${radius} ${radius} 0 0 1 ${radius * 2} 0`}
          fill="none"
          stroke={stage === 'BROKEN' ? '#ffd700' : color}
          strokeWidth={strokeW}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          filter="url(#neonGlow)"
          style={{ transition: 'stroke-dashoffset 0.1s linear' }}
        />
      </svg>
      
      <div style={{
        position: 'absolute',
        bottom: strokeW - 2,
        left: '50%',
        width: 3,
        height: radius - 5,
        background: '#fff',
        transformOrigin: 'bottom center',
        transform: `translateX(-50%) rotate(${rotation}deg)`,
        boxShadow: `0 0 15px ${color}`,
        borderRadius: 2
      }} />

      <div className={stage === 'BROKEN' ? 'gold-text' : ''} style={{
        position: 'absolute',
        bottom: -40,
        left: '50%',
        transform: 'translateX(-50%)',
        fontSize: stage === 'BROKEN' ? 48 : 32,
        fontWeight: 900,
        color: stage === 'BROKEN' ? 'transparent' : "#fff",
        fontFamily: "'Oxanium', sans-serif",
        textShadow: stage === 'BROKEN' ? "0 0 20px rgba(255,215,0,0.6)" : `0 0 20px ${color}`,
        transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
      }}>
        {stage === 'BROKEN' ? 100 : animatedPct.toFixed(1)}%
      </div>

      {stage === 'CRACKING' && (
        <div className="cracks-overlay animate-flicker" style={{ position: 'absolute', inset: 0, zIndex: 10, animation: 'flicker 0.1s infinite' }} />
      )}
    </div>
  );
}

// --- MAIN RESULTS SCREEN ---
export default function ResultsScreen({ score, scores, onRestart }) {
  const [visible, setVisible] = useState(false);
  const [stage, setStage] = useState('NORMAL'); // 'NORMAL', 'CRACKING', 'BROKEN'
  const finalHasFlashed = useRef(false);

  useEffect(() => { 
    const timer = setTimeout(() => setVisible(true), 100); 
    
    // Ascension sequence if score > 100
    if (score > 100) {
      const waitTimer = setTimeout(() => {
        setStage('CRACKING');
      }, 2500); // Wait for speedometer to climb

      const breakTimer = setTimeout(() => {
        playOrchestralWin(); // Stops results music automatically
        setStage('BROKEN');
      }, 3500); // 1s cracking duration

      return () => {
        clearTimeout(timer);
        clearTimeout(waitTimer);
        clearTimeout(breakTimer);
      };
    }
    
    return () => clearTimeout(timer);
  }, [score]);

  const totalQuestions = (scores && scores.length) ? scores.length : 1;
  const safeScore = typeof score === 'number' ? score : 0;
  
  // Calculate max possible score: determine what each question was WORTH if answered correctly.
  // For each question at index i in the scores array:
  //   - Positions 0-9: tier 0 → 1pt, 10-19: tier 1 → 2pt, 20-29: tier 2 → 3pt, 30-39: tier 3 → 4pt
  //   - Positions 40+: dungeon → 5pt
  // This works for normal (40q) and full game with dungeon (50q).
  const safescoresForCalc = scores || [];
  const isDungeonOnly = totalQuestions <= 10 && safescoresForCalc.some(s => s === 5);
  
  let maxPossibleScore = 0;
  for (let i = 0; i < totalQuestions; i++) {
    if (isDungeonOnly) {
      maxPossibleScore += 5; // All dungeon questions
    } else if (i >= 40) {
      maxPossibleScore += 5; // Dungeon tier
    } else {
      const tier = Math.min(Math.floor(i / 10), 3);
      maxPossibleScore += (tier + 1);
    }
  }
  maxPossibleScore = maxPossibleScore || 1;
  
  const pct = Math.max(0, Math.min(100, Math.round((safeScore / maxPossibleScore) * 1000) / 10));
  
  const safescores = scores || [];
  const correct = safescores.filter(s => s > 0).length;
  const wrong = safescores.filter(s => s < 0).length;
  const skipped = safescores.filter(s => s === 0).length;

  const getGrade = () => {
    if (pct >= 95) return { g: "S+", color: "#ffd700", label: stage === 'BROKEN' ? "DIVINE ASCENDANT" : "DUNGEON SOVEREIGN" };
    if (pct >= 85) return { g: "S", color: "#ffd700", label: "LEGENDARY HUNTER" };
    if (pct >= 75) return { g: "A", color: "#ff3333", label: "MASTER HUNTER" };
    if (pct >= 60) return { g: "B", color: "#ffaa00", label: "ELITE STALWART" };
    if (pct >= 45) return { g: "C", color: "#ffff00", label: "SURVIVOR" };
    return { g: "F", color: "#8b0000", label: "SOUL RECLAIMED" };
  };
  
  const { g, color, label } = getGrade();

  const formattedScore = stage === 'BROKEN' ? safeScore.toFixed(2) : (Math.min(safeScore, 100).toFixed(2));

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#000",
      fontFamily: "'JetBrains Mono', monospace",
      padding: "60px 20px",
      opacity: visible ? 1 : 0,
      transition: "opacity 1s ease",
      overflowY: "auto",
      position: 'relative',
      color: "#fff"
    }}>
      {/* Cinematic Background Video */}
      <video 
        src={finalScoreVideo}
        autoPlay loop muted playsInline
        style={{
          position: "fixed",
          inset: 0,
          width: "100%", height: "100%",
          objectFit: "cover",
          zIndex: 0,
          filter: "brightness(0.4) contrast(1.2)"
        }}
      />

      <div style={{ maxWidth: 800, margin: "0 auto", position: 'relative', zIndex: 10 }}>
        
        {/* Header Calibration */}
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <h1 className={stage === 'BROKEN' ? 'gold-text' : ''} style={{ 
            fontSize: "clamp(4rem, 15vw, 9rem)", 
            margin: 0, 
            fontWeight: 900, 
            fontFamily: "var(--font-royal-q)",
            color: stage === 'BROKEN' ? 'transparent' : "#ffd700",
            textShadow: `0 0 40px ${color}`,
            letterSpacing: "-2px"
          }}>
            {g}
          </h1>
          <div style={{ 
            fontSize: 16, 
            letterSpacing: "8px", 
            color: "#ffd700", 
            fontWeight: 800, 
            marginTop: -10,
            textTransform: "uppercase",
            opacity: stage === 'NORMAL' ? 1 : 0.8
          }}>
            {label}
          </div>
          
          {/* THE ASCENDED SCORE REVEAL */}
          <div className={stage === 'BROKEN' ? 'gold-text animate-pulse-glow' : ''} style={{
            marginTop: 20,
            fontSize: 48,
            fontWeight: 900,
            fontFamily: "var(--font-royal-q)",
            opacity: stage === 'BROKEN' ? 1 : 0,
            transition: 'opacity 0.6s ease',
            color: 'transparent'
          }}>
            {safeScore.toFixed(2)}
          </div>
        </div>

        {/* Meter Section */}
        <div style={{ marginBottom: 100 }}>
          <Speedometer pct={pct} color={color} stage={stage} />
        </div>

        {/* STATS FLASH AT THE END */}
        {stage === 'BROKEN' && !finalHasFlashed.current && (
           <div style={{
            position: "fixed", inset: 0,
            background: "#fff",
            animation: "shatter 0.4s ease-out forwards",
            zIndex: 100,
            pointerEvents: "none"
          }} onAnimationEnd={() => finalHasFlashed.current = true} />
        )}

        {/* Stats Glass Panels */}
        <div style={{
          display: "grid", 
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20, 
          marginBottom: 60
        }}>
          {[
            { label: "CLEARED CHAMBERS", value: correct, c: "#ffd700" },
            { label: "FATE'S TOLL", value: wrong, c: "#ff3344" },
            { label: "LOST SOULS", value: skipped, c: "#666" },
          ].map(({ label, value, c }) => (
            <div key={label} style={{
              padding: "30px 20px",
              background: "rgba(10, 10, 5, 0.8)",
              backdropFilter: "blur(15px)",
              border: `1px solid rgba(255,215,0,0.1)`,
              borderTop: `4px solid ${c}`,
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: `0 10px 30px rgba(0,0,0,0.8)`
            }}>
              <div style={{ 
                fontSize: 40, 
                fontWeight: 900, 
                color: c, 
                fontFamily: "var(--font-royal-q)",
                textShadow: `0 0 15px ${c}44`
              }}>{value}</div>
              <div style={{ fontSize: 10, color: "#fff", opacity: 0.4, letterSpacing: "2px", marginTop: 10, fontWeight: 700 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Final CTA */}
        <div style={{ textAlign: "center" }}>
          <button
            onClick={onRestart}
            style={{
              background: "linear-gradient(135deg, #ffd700 0%, #b8860b 100%)",
              border: "none",
              color: "#000",
              fontFamily: "var(--font-royal-q)",
              fontSize: 22, 
              fontWeight: 900,
              letterSpacing: "4px",
              padding: "20px 60px",
              cursor: "pointer",
              borderRadius: '8px',
              boxShadow: `0 0 30px #ffd70033`,
              transition: "transform 0.3s ease, box-shadow 0.3s ease"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = `0 0 50px #ffd70066`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = `0 0 30px #ffd70033`;
            }}
          >
            RE-ENTER DEPTHS
          </button>
          
          <div style={{ marginTop: 40, opacity: 0.4, fontSize: 11, letterSpacing: "12px", fontWeight: 700, color: "#ffd700" }}>
            HUNTER'S TRIAL // CONCLUDED
          </div>
        </div>
      </div>

    </div>
  );
}
