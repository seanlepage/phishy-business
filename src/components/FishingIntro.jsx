import { useEffect } from 'react';
import './fishing-intro.css';

export default function FishingIntro({ emailArrival, reducedMotion, onFinish }) {
  useEffect(() => {
    if (emailArrival && reducedMotion) return undefined;
    const timer = window.setTimeout(onFinish, emailArrival ? 7000 : 4200);
    return () => window.clearTimeout(timer);
  }, [emailArrival, reducedMotion, onFinish]);

  if (emailArrival) {
    return (
      <div
        className="fishing-intro email-arrival"
        role="dialog"
        aria-modal="true"
        aria-labelledby="email-arrival-title"
        onKeyDown={(event) => {
          if (event.key === 'Escape') onFinish();
        }}
      >
        <div className="email-arrival-content">
          <svg className="email-arrival-envelope" viewBox="0 0 160 140" aria-hidden="true">
            <path d="M80 0 V32 Q80 49 67 49 Q55 49 55 38" fill="none" stroke="#f8f2d9" strokeWidth="5" strokeLinecap="round" />
            <rect x="25" y="52" width="110" height="75" rx="8" fill="#fff9e9" stroke="#dfb979" strokeWidth="4" />
            <path d="M28 58 L80 95 L132 58 M28 122 L63 91 M132 122 L97 91" fill="none" stroke="#dfb979" strokeWidth="4" strokeLinejoin="round" />
          </svg>
          <p className="email-arrival-label">Phishing awareness</p>
          <h1 id="email-arrival-title">You clicked a simulated phishing link</h1>
          <p>This was a training exercise. Always check unexpected requests before clicking links.</p>
          <button className="email-arrival-continue" type="button" onClick={onFinish} autoFocus>
            Continue to the site
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fishing-intro"
      role="dialog"
      aria-modal="true"
      aria-label="Fishing for emails introduction"
      onKeyDown={(event) => {
        if (event.key === 'Escape') onFinish();
      }}
    >
      <div className="intro-sun" aria-hidden="true" />
      <div className="intro-island intro-island-left" aria-hidden="true" />
      <div className="intro-island intro-island-right" aria-hidden="true" />
      <div className="intro-water" aria-hidden="true">
        <div className="intro-wave intro-wave-one" />
        <div className="intro-wave intro-wave-two" />
      </div>

      <div className="intro-heading">
        <span>Welcome to Phishy Buisness</span>
        <p>Fishing for emails<span className="intro-dots">...</span></p>
      </div>

      <svg className="intro-scene" viewBox="0 0 800 520" aria-hidden="true">
        {/* Palm and sandy shore */}
        <path d="M-10000 415 H0 Q110 355 260 423 L260 10000 H-10000Z" fill="#eacb90" />
        <path d="M86 407 Q111 270 78 170" fill="none" stroke="#936440" strokeWidth="20" strokeLinecap="round" />
        <path d="M78 178 Q20 122 0 173 Q29 157 64 183 Q21 174 0 222 Q35 196 78 188 Q119 181 155 204 Q142 165 91 179 Q127 144 162 150 Q128 120 78 178Z" fill="#267b68" />
        <path d="M79 177 Q54 120 19 123 Q53 142 71 181 Q79 131 110 110 Q111 145 87 181Z" fill="#1e6b5d" />
        {/* Jetty */}
        <path d="M183 414 H405 L425 433 H180Z" fill="#a96f48" />
        <path d="M205 432 H224 V510 H205Z M370 432 H389 V510 H370Z" fill="#85563d" />
        <path d="M193 420 H407" stroke="#d3a070" strokeWidth="4" strokeLinecap="round" />
        {/* Fisherman */}
        <path d="M296 347 Q310 338 329 350 L343 390 L304 397 L286 371Z" fill="#f3a65b" />
        <circle cx="312" cy="325" r="20" fill="#bd7d55" />
        <path d="M289 320 Q294 294 316 297 Q336 299 337 319Z" fill="#f0d496" />
        <path d="M284 320 H343" stroke="#d5aa69" strokeWidth="7" strokeLinecap="round" />
        <path d="M313 387 Q330 387 344 400 L367 410 M305 390 L295 416" fill="none" stroke="#315f67" strokeWidth="17" strokeLinecap="round" />
        <path d="M324 354 L349 373 L371 354" fill="none" stroke="#bd7d55" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        {/* Rod and line */}
        <path d="M342 383 Q407 260 565 135" fill="none" stroke="#604939" strokeWidth="6" strokeLinecap="round" />
        <path className="intro-line" d="M565 135 L565 365" fill="none" stroke="#f8f2d9" strokeWidth="2" />
        <g className="intro-envelope">
          <rect x="532" y="365" width="66" height="46" rx="5" fill="#fff9e9" stroke="#dfb979" strokeWidth="3" />
          <path d="M534 369 L565 391 L596 369 M534 408 L554 390 M596 408 L576 390" fill="none" stroke="#dfb979" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="565" cy="391" r="4" fill="#e8856a" />
        </g>
        <path d="M486 428 Q520 419 552 428 M578 438 Q609 429 643 438 M451 451 Q476 445 502 451" fill="none" stroke="#a9e3db" strokeWidth="4" strokeLinecap="round" opacity=".8" />
      </svg>

      <button className="intro-skip" type="button" onClick={onFinish} autoFocus>
        Skip intro
      </button>
    </div>
  );
}
