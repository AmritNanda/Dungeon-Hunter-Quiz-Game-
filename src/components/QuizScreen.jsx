import { useState, useEffect, useRef, useCallback } from 'react';
import ParticleBurst from './ParticleBurst';
import { QUESTIONS } from '../constants/questions';
import { TIERS } from '../constants/tiers';
import { playCorrect, playWrong, playDungeonCorrect, playDungeonWrong, playDungeonTick, playDungeonHeartbeat, stopDungeonHeartbeat, playTick, playPhaseMusic } from '../utils/audio';
import dungeonVideo from '../assets/video/dungeon_bg.mp4';
import q1_25Video from '../assets/video/q1-25.mp4';
import q26_50Video from '../assets/video/q26-50.mp4';
import q51_75Video from '../assets/video/q51-75.mp4';
import q76_100Video from '../assets/video/q76-100.mp4';
import ScoreMeter from './ScoreMeter';
import LevelTransition from './LevelTransition';

export default function QuizScreen({ onFinish, audioCtx, isDungeon = false, initialScore = 0, initialScores = [], initialQIdx = 0 }) {
  const [qIdx, setQIdx] = useState(initialQIdx);
  const [score, setScore] = useState(initialScore);
  const [scores, setScores] = useState(initialScores);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [selected, setSelected] = useState([]);
  const [revealed, setRevealed] = useState(false);
  const [shake, setShake] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [particles, setParticles] = useState([]);
  const [mounted, setMounted] = useState(true);
  const containerRef = useRef(null);
  const prevTierRef = useRef(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showLevelTransition, setShowLevelTransition] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(0);

  const getInitialTime = (tIdx) => {
    if (tIdx < 5) return 30;
    if (tIdx < 10) return 45;
    if (tIdx < 15) return 60;
    return null;
  };

  const tier = Math.min(Math.floor(qIdx / 10), 3);
  const theme = TIERS[tier];

  useEffect(() => {
    if (isDungeon) {
      setTimeLeft(null);
      // Start ambient heartbeat for dungeon atmosphere
      playDungeonHeartbeat(audioCtx);
      return () => stopDungeonHeartbeat();
    }
    setTimeLeft(getInitialTime(tier));
  }, [qIdx, tier, isDungeon, audioCtx]);

  const handleNext = useCallback((isCorrect, isSkipped = false) => {
    if (transitioning) return;
    setTransitioning(true);
    
    const pointValue = isDungeon ? 5 : (tier + 1);
    let penaltyValue = isDungeon ? 2 : (tier === 0 ? 0.25 : tier === 1 ? 0.5 : tier === 2 ? 1 : 2);
    
    if (isSkipped && !isDungeon) {
      penaltyValue = 0;
    }
    
    const newScore = isCorrect ? score + pointValue : score - penaltyValue;
    setScore(newScore);
    
    const scoreChange = isCorrect ? pointValue : -penaltyValue;
    setScores(prev => [...prev, scoreChange]);

    const delay = 1000;

    setTimeout(() => {
      const isOver = isDungeon ? (qIdx >= initialQIdx + 9) : (qIdx >= 39);
      if (isOver) {
        if (isDungeon) stopDungeonHeartbeat();
        onFinish(newScore, [...scores, scoreChange], qIdx + 1);
      } else {
        setQIdx(prev => prev + 1);
        setRevealed(false);
        setTransitioning(false);
        setSelected([]);
      }
    }, delay);
  }, [qIdx, score, scores, transitioning, onFinish, isDungeon, initialQIdx, tier]);

  useEffect(() => {
    if (timeLeft === null || isDungeon || showLevelTransition) return;
    if (timeLeft <= 0) {
      playWrong(audioCtx);
      handleNext(false);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, audioCtx, handleNext, isDungeon, showLevelTransition]);

  useEffect(() => {
    // If it's a milestone (0, 25, 50, 75), trigger the cinematic transition
    if (!isDungeon && qIdx % 10 === 0) {
      setCurrentLevel(Math.floor(qIdx / 10));
      setShowLevelTransition(true);
    }
  }, [qIdx, isDungeon]);

  useEffect(() => {
    // If dungeon starts, show the TRANSFORMATION level
    if (isDungeon && qIdx === initialQIdx) {
      setCurrentLevel(4);
      setShowLevelTransition(true);
    }
  }, [isDungeon, qIdx, initialQIdx]);

  useEffect(() => {
    // Determine pool... 
    const tierNum = isDungeon ? 5 : (tier + 1);
    const pool = QUESTIONS.filter(q => q.tier === tierNum);
    if (pool.length > 0) {
      const randomQ = pool[Math.floor(Math.random() * pool.length)];
      setCurrentQuestion(randomQ);
    }
  }, [qIdx, tier, isDungeon]);

  useEffect(() => {
    if (isDungeon || showLevelTransition) return;
    playPhaseMusic(qIdx);
  }, [qIdx, isDungeon, showLevelTransition]);

  const toggleSelect = useCallback((i) => {
    if (revealed || transitioning || !currentQuestion) return;
    isDungeon ? playDungeonTick(audioCtx) : playTick(audioCtx);
    setSelected(s => s.includes(i) ? s.filter(x => x !== i) : [...s, i]);
  }, [revealed, transitioning, audioCtx, currentQuestion, isDungeon]);

  const spawnParticles = useCallback(() => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const id = Date.now();
    setParticles(p => [...p, { id, x: cx, y: cy, color: theme.primary }]);
    setTimeout(() => setParticles(p => p.filter(x => x.id !== id)), 1000);
  }, [theme.primary]);

  const handleTransitionDone = useCallback(() => {
    setShowLevelTransition(false);
  }, []);

  const confirmAnswer = useCallback(() => {
    if (transitioning || !currentQuestion) return;
    const correctSet = new Set(currentQuestion.correct);
    const selectedSet = new Set(selected);
    const allCorrect = currentQuestion.correct.every(c => selectedSet.has(c)) && selected.every(c => correctSet.has(c));
    
    setRevealed(true);
    if (allCorrect) {
      isDungeon ? playDungeonCorrect(audioCtx) : playCorrect(audioCtx);
      spawnParticles();
    } else {
      isDungeon ? playDungeonWrong(audioCtx) : playWrong(audioCtx);
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
    handleNext(allCorrect);
  }, [transitioning, currentQuestion, selected, audioCtx, spawnParticles, handleNext, isDungeon]);

  if (!currentQuestion) return null;

  const getBackgroundVideo = () => {
    if (isDungeon) return dungeonVideo;
    if (qIdx < 10) return q1_25Video;
    if (qIdx < 20) return q26_50Video;
    if (qIdx < 30) return q51_75Video;
    return q76_100Video;
  };

  const totalCorrectNum = currentQuestion.correct.length;
  const isMulti = totalCorrectNum > 1;
  const artifactTier = isDungeon ? 4 : Math.min(3, Math.floor(qIdx / 10));

  return (
    <div ref={containerRef} className="quiz-container" style={{ position: "relative", minHeight: "100vh", padding: "2rem", fontFamily: "'JetBrains Mono', monospace", color: "#fff" }}>
      <video  
        autoPlay loop muted playsInline
        src={getBackgroundVideo()}
        style={{
          position: "fixed", inset: 0,
          width: "100%", height: "100%",
          objectFit: "cover", zIndex: -5,
          filter: "blur(4px) brightness(0.25)"
        }}
      />

      <header style={{ 
        display: "flex", justifyContent: "space-between", 
        alignItems: "center", marginBottom: "2rem",
        borderBottom: `2px solid ${isDungeon ? "#ff4444" : theme.primary}`,
        paddingBottom: "1rem"
      }}>
          <div style={{ color: isDungeon ? "#ff4444" : (theme.primary === "#00e5ff" ? "#ffd700" : theme.primary), fontSize: "0.8rem", letterSpacing: "2px" }}>
            {isDungeon ? "TRIAL: SECRET DUNGEON" : `TRIAL: ${theme.name.toUpperCase()}`}
          </div>
          <div style={{ fontSize: "1.5rem", fontWeight: "bold", fontFamily: "var(--font-royal-q)", color: "#ffd700" }}>
            CHAMBER {qIdx + 1}
          </div>
        
        {timeLeft !== null && !isDungeon && (
          <div style={{ 
            fontSize: "2rem", fontWeight: "mono",
            color: timeLeft < 10 ? "#ff4444" : "#fff",
            animation: timeLeft < 10 ? "pulse 0.5s infinite" : "none"
          }}>
            {timeLeft}s
          </div>
        )}

        <div style={{ textAlign: "right" }}>
          <ScoreMeter score={score} isDungeon={isDungeon} preventBreak={true} />
        </div>
      </header>

      <div style={{ maxWidth: 800, margin: "0 auto", opacity: mounted ? 1 : 0, transition: "opacity 0.4s ease" }}>
        {(!showLevelTransition || qIdx > 0) && (
          <div style={{ visibility: showLevelTransition ? "hidden" : "visible" }}>
            <div 
              className={`dungeon-container artifact-tier-${artifactTier}`} 
              style={{ padding: "40px", marginBottom: 24, animation: shake ? "shake 0.5s ease" : "none" }}
            >
              <h2 className={`royal-text-texture text-tier-${artifactTier}`} style={{ fontSize: 24, lineHeight: 1.5, fontWeight: 700, marginBottom: isMulti ? 16 : 0 }}>
                {currentQuestion.q}
              </h2>
              {isMulti && <div style={{ fontSize: 12, color: artifactTier >= 3 ? "#ffcc33" : "#8c7365", letterSpacing: "2px", fontFamily: "var(--font-royal-s)" }}>&gt; ANCIENT INPUT DETECTED</div>}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
              {currentQuestion.opts.map((opt, i) => {
                const isSelected = selected.includes(i);
                const isCorrect = currentQuestion.correct.includes(i);
              
                let stateClass = "";
                if (revealed) {
                  if (isCorrect) stateClass = "correct";
                  else if (isSelected) stateClass = "wrong";
                } else if (isSelected) {
                  stateClass = "selected";
                }

                return (
                  <div 
                    key={i} 
                    onClick={() => toggleSelect(i)} 
                    className={`dungeon-option artifact-tier-${artifactTier} ${stateClass}`}
                    style={{ cursor: revealed ? "default" : "pointer", fontSize: 20 }}
                  >
                    <span className={`royal-text-texture text-tier-${artifactTier}`} style={{ opacity: (revealed && !isCorrect && !isSelected) ? 0.5 : 1 }}>
                      {opt}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div style={{ display: "flex", gap: "1rem", visibility: showLevelTransition ? "hidden" : "visible" }}>
          <button 
            onClick={confirmAnswer} 
            className="dungeon-action-btn primary"
            style={{ flex: 1, padding: "1rem", cursor: "pointer" }}
          >
            CONFIRM
          </button>
          {!revealed && !isDungeon && (
            <button 
              onClick={() => handleNext(false, true)} 
              className="dungeon-action-btn"
              style={{ padding: "1rem", minWidth: "150px", cursor: "pointer" }}
            >
              SKIP
            </button>
          )}
        </div>
      </div>

      {particles.map(p => (
        <ParticleBurst key={p.id} x={p.x} y={p.y} color={p.color} onDone={() => { }} />
      ))}
      {showLevelTransition && (
        <LevelTransition 
          level={currentLevel} 
          onDone={handleTransitionDone} 
        />
      )}
    </div>
  );
}
