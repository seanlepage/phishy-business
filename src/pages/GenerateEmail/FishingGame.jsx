import { useEffect, useRef, useState } from 'react';
import BettaFishSvg from '../HowToFight/howToFight/BettaFishSvg.jsx';
import { lureHitsDebris } from './fishingGameCollision.js';
import { chooseFish } from './fishingGameFish.js';
import { readHighScore, saveHighScore } from './fishingGameScores.js';
import './fishing-game.css';

const startingEmails = 3;
const depths = [55, 75, 35, 65, 45];
const initialFish = { x: -0.15, depth: depths[0], hooked: false, pass: 0, ...chooseFish(0) };
const initialDebris = [
  { x: 1.05, depth: 35, speed: 0.16, kind: 'can' },
  { x: 1.55, depth: 70, speed: 0.2, kind: 'bottle' },
];

function spawnFish(pass) {
  return { x: -0.15, depth: depths[pass % depths.length], hooked: false, pass, ...chooseFish(Math.random()) };
}

function Envelope() {
  return (
    <svg viewBox="0 0 70 50" aria-hidden="true">
      <rect x="2" y="2" width="66" height="46" rx="5" fill="#fff9e9" stroke="#d8ae71" strokeWidth="3" />
      <path d="M4 6 L35 28 L66 6 M4 45 L24 26 M66 45 L46 26" fill="none" stroke="#d8ae71" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="35" cy="28" r="4" fill="#e8856a" />
    </svg>
  );
}

export default function FishingGame() {
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    try {
      return { value: readHighScore(window.localStorage), error: '' };
    } catch {
      return { value: 0, error: 'Your high score could not be loaded or saved in this browser.' };
    }
  });
  const [emails, setEmails] = useState(startingEmails);
  const [depth, setDepth] = useState(0);
  const [fish, setFish] = useState(initialFish);
  const [debris, setDebris] = useState(initialDebris);
  const [message, setMessage] = useState('');
  const [result, setResult] = useState(null);
  const launchRef = useRef(null);
  const pondRef = useRef(null);
  const lureRef = useRef(null);
  const depthControlRef = useRef(null);
  const replayRef = useRef(null);
  const returnFocus = useRef(false);
  const fishRef = useRef(initialFish);
  const debrisRef = useRef(initialDebris);
  const depthRef = useRef(0);
  const previousDepthRef = useRef(0);
  const scoreRef = useRef(0);
  const emailsRef = useRef(startingEmails);
  const finished = emails === 0;
  const showFinish = finished && !result;

  useEffect(() => {
    if (score <= highScore.value) return;
    try {
      const best = saveHighScore(window.localStorage, score);
      setHighScore({ value: best, error: '' });
    } catch {
      setHighScore({ value: score, error: 'Your high score could not be loaded or saved in this browser.' });
    }
  }, [score, highScore.value]);

  useEffect(() => {
    if (playing) {
      if (showFinish) replayRef.current?.focus();
      else depthControlRef.current?.focus();
    }
  }, [playing, showFinish]);

  useEffect(() => {
    if (!playing && returnFocus.current) {
      launchRef.current?.focus();
      returnFocus.current = false;
    }
  }, [playing]);

  useEffect(() => {
    if (!playing || finished || result) return undefined;

    let frame;
    let lastTime;
    function swim(time) {
      const elapsed = lastTime === undefined ? 0 : Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      let next = fishRef.current;
      let outcome = null;
      const nextDebris = debrisRef.current.map((item) => ({
        ...item,
        x: item.x - elapsed * item.speed < -0.1 ? 1.1 : item.x - elapsed * item.speed,
      }));

      if (next.hooked) {
        const pond = pondRef.current;
        const lure = lureRef.current;
        // Check the whole reel-in path so a quick move cannot skip over debris.
        const previousY = (10 + previousDepthRef.current * 0.75) / 100;
        const currentY = (10 + depthRef.current * 0.75) / 100;
        const hit = pond && lure && nextDebris.some((item) => lureHitsDebris(
          item, previousY, currentY,
          { width: pond.clientWidth, height: pond.clientHeight },
          { width: lure.offsetWidth, height: lure.offsetHeight },
        ));

        if (hit) {
          emailsRef.current -= 1;
          setEmails(emailsRef.current);
          setMessage('Debris hit your email! You lost a lure.');
          outcome = 'lost';
        } else if (depthRef.current <= 3) {
          scoreRef.current += next.points;
          setScore(scoreRef.current);
          setMessage(`Caught a ${next.color} fish! +${next.points} ${next.points === 1 ? 'point' : 'points'}.`);
          outcome = 'caught';
        }
      } else {
        const x = next.x + elapsed * 0.24;
        if (x > 1.15) {
          const pass = next.pass + 1;
          next = spawnFish(pass);
        } else {
          const mouthX = x + 0.1;
          const hooked = Math.abs(mouthX - 0.5) < 0.055 && Math.abs(next.depth - depthRef.current) < 9;
          if (hooked) setMessage('');
          next = { ...next, x, hooked };
        }
      }

      fishRef.current = next;
      debrisRef.current = nextDebris;
      previousDepthRef.current = depthRef.current;
      setFish(next);
      setDebris(nextDebris);
      if (outcome) setResult(outcome);
      else frame = window.requestAnimationFrame(swim);
    }

    frame = window.requestAnimationFrame(swim);
    return () => window.cancelAnimationFrame(frame);
  }, [playing, finished, result]);

  useEffect(() => {
    if (!playing || !result) return undefined;

    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 700;
    const timer = window.setTimeout(() => {
      if (!finished) {
        const pass = fishRef.current.pass + 1;
        const next = spawnFish(pass);
        fishRef.current = next;
        setFish(next);
        if (result === 'lost') {
          depthRef.current = 0;
          previousDepthRef.current = 0;
          setDepth(0);
        }
      }
      setResult(null);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [playing, result, finished]);

  function changeDepth(value) {
    const next = Math.max(0, Math.min(100, value));
    depthRef.current = next;
    setDepth(next);
  }

  function moveLure(event) {
    if (result) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    changeDepth(((event.clientY - bounds.top) / bounds.height - 0.1) / 0.75 * 100);
  }

  function startGame() {
    scoreRef.current = 0;
    emailsRef.current = startingEmails;
    const firstFish = spawnFish(0);
    fishRef.current = firstFish;
    debrisRef.current = initialDebris;
    previousDepthRef.current = 0;
    setFish(firstFish);
    setDebris(initialDebris);
    setScore(0);
    setEmails(startingEmails);
    setMessage('');
    setResult(null);
    changeDepth(0);
    setPlaying(true);
  }

  const lureTop = 10 + depth * 0.75;

  return (
    <section className="fishing-game" aria-label="Fishing minigame">
      {!playing ? (
        <button ref={launchRef} className="fishing-game-launch" type="button" onClick={startGame} aria-label="Open fishing minigame">
          <span className="fishing-game-water" aria-hidden="true"><Envelope /></span>
        </button>
      ) : (
        <div className="fishing-game-card">
          <div className="fishing-game-heading">
            <div>
              <p className="fishing-game-eyebrow">A little break</p>
              <h2>Go phishing!</h2>
            </div>
            <button type="button" className="fishing-game-close" onClick={() => {
              returnFocus.current = true;
              setPlaying(false);
            }} aria-label="Close fishing game">×</button>
          </div>
          <p>Hook a fish with your email lure, then lift it to the surface. Once a fish bites, avoid the debris: if it hits your email, you lose the lure. Red fish are worth 1 point, blue 3, and rare gold fish 10!</p>
          <p className="fishing-game-score" role="status">
            {showFinish ? `Out of emails! Final score: ${score} points.` : `Score: ${score} points. Emails left: ${emails}. ${result ? message : fish.hooked ? `A ${fish.color} fish bit! Avoid the debris and lift it to the surface.` : message}`} High score: {highScore.value} points.
          </p>
          {highScore.error && <p role="status">{highScore.error}</p>}
          <div
            ref={pondRef}
            className="fishing-game-pond"
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              moveLure(event);
            }}
            onPointerMove={(event) => {
              if (event.pointerType === 'mouse' || event.buttons) moveLure(event);
            }}
            aria-hidden="true"
          >
            <span className="fishing-game-surface" />
            {!showFinish && (
              <>
                <span className={`fishing-game-line ${result === 'lost' ? 'is-lost' : ''}`} style={{ height: `${lureTop}%` }} />
                <span ref={lureRef} className={`fishing-game-lure ${result === 'lost' ? 'is-lost' : ''}`} style={{ top: `${lureTop}%` }}><Envelope /></span>
                {debris.map((item) => (
                  <span
                    key={item.kind}
                    className={`fishing-game-debris fishing-game-debris-${item.kind}`}
                    style={{ left: `${item.x * 100}%`, top: `${10 + item.depth * 0.75}%` }}
                  >
                    {item.kind === 'can' ? '🥫' : '🧴'}
                  </span>
                ))}
                <span
                  className={`fishing-game-fish ${result ? `is-${result}` : ''}`}
                  style={{
                    left: `${fish.hooked ? 40 : fish.x * 100}%`,
                    top: `${fish.hooked ? lureTop : 10 + fish.depth * 0.75}%`,
                  }}
                >
                  <BettaFishSvg variant={fish.variant} />
                </span>
              </>
            )}
            {showFinish && <span className="fishing-game-finish">📭</span>}
          </div>
          {!showFinish ? (
            <label className="fishing-game-control">
              Lure depth <span>Move over the water, or use the slider (left is shallower, right is deeper).</span>
              <input ref={depthControlRef} type="range" min="0" max="100" step="1" value={depth} onChange={(event) => { if (!result) changeDepth(Number(event.target.value)); }} aria-disabled={result ? true : undefined} aria-valuetext={depth <= 3 ? 'At the surface' : `${depth}% deep`} />
            </label>
          ) : (
            <button ref={replayRef} className="secondary-button fishing-game-replay" type="button" onClick={startGame}>Play again</button>
          )}
        </div>
      )}
    </section>
  );
}
