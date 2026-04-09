import { useState, useEffect, useRef } from 'react';
import { playOrchestralWin } from '../utils/audio';

export default function ScoreMeter({ score, isDungeon, preventBreak = false }) {
  const [stage, setStage] = useState('NORMAL'); // 'NORMAL', 'CRACKING', 'BROKEN'
  const hasExploded = useRef(false);

  useEffect(() => {
    if (score > 100 && !hasExploded.current && !preventBreak) {
      hasExploded.current = true;
      setStage('CRACKING');
      
      // Cracking duration: jitter for a bit
      setTimeout(() => {
        playOrchestralWin();
        setStage('BROKEN');
      }, 1000);
    }
  }, [score, preventBreak]);

  const displayScore = stage === 'BROKEN' ? score : Math.min(score, 100);

  return (
    <div className="score-meter-wrapper" style={{ position: "relative", textAlign: "right" }}>
      <div style={{ fontSize: "0.8rem", opacity: 0.6, marginBottom: "4px" }}>
        {stage === 'BROKEN' ? "ASCENDED SCORE" : "SCORE POTENTIAL"}
      </div>

      <div style={{ position: "relative" }}>
        {/* The Base Score Display */}
        <div 
          className={`
            ${stage === 'CRACKING' ? 'animate-meter-shake' : ''} 
            ${stage === 'BROKEN' ? 'gold-text' : ''}
          `}
          style={{
            fontSize: stage === 'BROKEN' ? "2.2rem" : "1.5rem",
            color: stage === 'BROKEN' ? "transparent" : (isDungeon ? "#ff4444" : "#00ff88"),
            fontFamily: "'Oxanium', sans-serif",
            fontWeight: 800,
            transition: "all 0.3s ease",
            animation: stage === 'CRACKING' ? "meter-shake 0.1s infinite" : (stage === 'BROKEN' ? "gold-shine 3s linear infinite" : "none"),
            textShadow: stage === 'BROKEN' ? "0 0 20px rgba(255,215,0,0.5)" : "none"
          }}
        >
          {displayScore.toFixed(2)}
        </div>

        {/* Cracks Overlay */}
        {stage === 'CRACKING' && (
          <div className="cracks-overlay" style={{
            position: "absolute", inset: 0,
            zIndex: 10,
            animation: "flicker 0.2s infinite"
          }} />
        )}

        {/* Explosion Flash */}
        {stage === 'BROKEN' && !window.hasFlashed && (
          <div style={{
            position: "absolute", top: "50%", left: "50%",
            width: "10px", height: "10px",
            background: "#fff", borderRadius: "50%",
            transform: "translate(-50%, -50%)",
            animation: "shatter 0.6s ease-out forwards",
            zIndex: 20
          }} onAnimationEnd={() => window.hasFlashed = true} />
        )}
      </div>
    </div>
  );
}
