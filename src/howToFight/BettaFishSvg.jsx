import { useId } from 'react';

export default function BettaFishSvg({ variant = 'attacker', isDead = false }) {
  const uid = useId().replace(/:/g, '');
  const isCrimson = variant === 'attacker';
  const isGold = variant === 'gold';

  const bodyGrad = `body-${uid}`;
  const finGrad = `fin-${uid}`;
  const finEdgeGrad = `fin-edge-${uid}`;
  const sheenGrad = `sheen-${uid}`;
  const scalePat = `scales-${uid}`;
  const bodyClip = `clip-${uid}`;

  const rayColor = isGold ? 'rgba(102, 62, 4, 0.42)' : isCrimson ? 'rgba(65, 4, 4, 0.42)' : 'rgba(120, 215, 255, 0.36)';
  const scaleStroke = isGold ? 'rgba(255, 239, 159, 0.4)' : isCrimson ? 'rgba(255, 165, 130, 0.24)' : 'rgba(130, 230, 255, 0.28)';

  return (
    <svg
      viewBox="0 0 220 165"
      className={`betta-svg ${isDead ? 'is-dead-fish' : 'is-swimming-fish'}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bodyGrad} x1="12%" y1="10%" x2="88%" y2="90%">
          {isGold ? (
            <>
              <stop offset="0%" stopColor="#ffe17a" />
              <stop offset="42%" stopColor="#d99b19" />
              <stop offset="78%" stopColor="#98600c" />
              <stop offset="100%" stopColor="#5c3405" />
            </>
          ) : isCrimson ? (
            <>
              <stop offset="0%" stopColor="#d92b1a" />
              <stop offset="42%" stopColor="#9e110b" />
              <stop offset="78%" stopColor="#5c0707" />
              <stop offset="100%" stopColor="#350304" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#2684ff" />
              <stop offset="40%" stopColor="#0f3ea6" />
              <stop offset="78%" stopColor="#081c59" />
              <stop offset="100%" stopColor="#040d2e" />
            </>
          )}
        </linearGradient>

        <linearGradient id={finGrad} x1="0%" y1="15%" x2="100%" y2="85%">
          {isGold ? (
            <>
              <stop offset="0%" stopColor="#ffed9a" stopOpacity="0.88" />
              <stop offset="45%" stopColor="#e9ad2d" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#a5680b" stopOpacity="0.96" />
            </>
          ) : isCrimson ? (
            <>
              <stop offset="0%" stopColor="#ff4d2e" stopOpacity="0.88" />
              <stop offset="45%" stopColor="#c41912" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#690808" stopOpacity="0.96" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#48c6ff" stopOpacity="0.88" />
              <stop offset="48%" stopColor="#1452d6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0a1f6b" stopOpacity="0.96" />
            </>
          )}
        </linearGradient>

        <radialGradient id={finEdgeGrad} cx="65%" cy="50%" r="65%">
          {isGold ? (
            <>
              <stop offset="0%" stopColor="#98600c" stopOpacity="0.98" />
              <stop offset="72%" stopColor="#e5a528" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffe58a" stopOpacity="0.62" />
            </>
          ) : isCrimson ? (
            <>
              <stop offset="0%" stopColor="#850c08" stopOpacity="0.98" />
              <stop offset="72%" stopColor="#d92718" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ff6b4a" stopOpacity="0.62" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#0a2472" stopOpacity="0.98" />
              <stop offset="72%" stopColor="#1f75ff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#6be0ff" stopOpacity="0.65" />
            </>
          )}
        </radialGradient>

        <linearGradient id={sheenGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
        </linearGradient>

        <pattern id={scalePat} width="9" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M0,4 Q4.5,0 9,4 Q4.5,8 0,4"
            fill="none"
            stroke={scaleStroke}
            strokeWidth="0.9"
          />
        </pattern>

        <clipPath id={bodyClip}>
          <path d="M74,82 C92,62 126,55 158,60 C177,63 194,71 204,80 C197,89 182,97 162,101 C132,107 98,104 74,90 Z" />
        </clipPath>
      </defs>

      {/* Animated swimming fish group */}
      <g className="betta-swim-body">
        {/* Flowing Halfmoon Caudal (Tail) Fin */}
        <g className="betta-tail-fin">
        <path
          d="M80,82 C62,48 36,24 14,34 C4,40 12,56 8,68 C2,82 6,96 12,108 C6,122 18,136 34,132 C54,126 68,108 80,89 Z"
          fill={`url(#${finEdgeGrad})`}
        />
        <g stroke={rayColor} strokeWidth="1.25" fill="none" strokeLinecap="round">
          <path d="M78,83 Q48,54 18,38" />
          <path d="M78,84 Q46,64 12,52" />
          <path d="M78,85 Q44,74 9,70" />
          <path d="M78,86 Q44,85 8,86" />
          <path d="M78,87 Q46,96 12,103" />
          <path d="M78,88 Q50,108 18,120" />
          <path d="M78,89 Q58,116 32,128" />
        </g>
      </g>

      {/* Sweeping Dorsal Fin */}
      <g className="betta-dorsal-fin">
        <path
          d="M90,66 C86,36 106,12 134,14 C150,16 156,36 146,59 C128,59 108,61 90,66 Z"
          fill={`url(#${finGrad})`}
        />
        <g stroke={rayColor} strokeWidth="1.15" fill="none" strokeLinecap="round">
          <path d="M98,64 Q98,38 112,21" />
          <path d="M110,61 Q114,36 127,17" />
          <path d="M123,60 Q130,36 141,21" />
          <path d="M135,59 Q142,40 148,32" />
        </g>
      </g>

      {/* Long Flowing Anal (Bottom) Fin */}
      <g className="betta-anal-fin">
        <path
          d="M84,93 C84,126 102,150 132,150 C152,150 164,130 154,101 C132,105 106,104 84,93 Z"
          fill={`url(#${finGrad})`}
        />
        <g stroke={rayColor} strokeWidth="1.15" fill="none" strokeLinecap="round">
          <path d="M94,97 Q96,124 108,142" />
          <path d="M108,101 Q112,128 122,147" />
          <path d="M122,103 Q128,128 138,146" />
          <path d="M136,103 Q144,124 150,138" />
        </g>
      </g>

      {/* Pelvic (Ventral) Fins */}
      <path
        className="betta-pelvic-fin"
        d="M158,100 C152,118 144,132 136,138 C148,136 162,124 170,98 Z"
        fill={`url(#${finGrad})`}
        opacity="0.92"
      />

      {/* Sculpted Fish Body */}
      <path
        d="M74,82 C92,62 126,55 158,60 C177,63 194,71 204,80 C197,89 182,97 162,101 C132,107 98,104 74,90 Z"
        fill={`url(#${bodyGrad})`}
      />

      {/* Iridescent Scale Pattern & Top-to-Bottom Depth Sheen */}
      <g clipPath={`url(#${bodyClip})`}>
        <rect x="70" y="52" width="140" height="58" fill={`url(#${scalePat})`} />
        <rect x="70" y="52" width="140" height="58" fill={`url(#${sheenGrad})`} />
      </g>

      {/* Flared Gill Operculum / Betta Fighting Beard */}
      <g className="betta-gill-flare">
        <path
          d="M166,64 C156,74 156,90 166,99"
          fill="none"
          stroke="rgba(0, 0, 0, 0.45)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M169,66 C160,75 160,89 169,97"
          fill="none"
          stroke={isGold ? 'rgba(255, 231, 155, 0.55)' : isCrimson ? 'rgba(255, 130, 100, 0.45)' : 'rgba(110, 225, 255, 0.5)'}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* Translucent Fluttering Pectoral Fin */}
      <path
        className="betta-pectoral-fin"
        d="M156,84 C144,82 132,90 130,101 C140,103 152,98 158,90 Z"
        fill={isGold ? 'rgba(255, 219, 118, 0.5)' : isCrimson ? 'rgba(255, 130, 105, 0.45)' : 'rgba(130, 225, 255, 0.48)'}
        stroke={isGold ? 'rgba(255, 242, 190, 0.45)' : isCrimson ? 'rgba(255, 200, 180, 0.35)' : 'rgba(210, 248, 255, 0.4)'}
        strokeWidth="0.9"
      />

      {/* Mouth / Jaw Contour */}
      <path
        d="M204,80 Q196,82 190,85"
        fill="none"
        stroke="rgba(10, 5, 5, 0.65)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Realistic Layered Eye */}
      {isDead ? (
        <g>
          <circle cx="182" cy="76" r="6.2" fill="#cbd5e1" opacity="0.85" />
          <g stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round">
            <line x1="178" y1="72" x2="186" y2="80" />
            <line x1="186" y1="72" x2="178" y2="80" />
          </g>
        </g>
      ) : (
        <g>
          <circle cx="182" cy="76" r="6.5" fill="#0d0d0d" />
          <circle cx="182" cy="76" r="5.2" fill={isGold ? '#f5cb5b' : isCrimson ? '#d9822b' : '#58c4ff'} />
          <circle cx="183" cy="76" r="3.4" fill="#080808" />
          <circle cx="184.5" cy="74.2" r="1.5" fill="#ffffff" />
          <circle cx="180.8" cy="77.8" r="0.7" fill="rgba(255,255,255,0.7)" />
        </g>
      )}
      </g>

      {/* Tiny trailing swim bubbles when alive */}
      {!isDead && (
        <g className="betta-swim-bubbles" aria-hidden="true">
          <circle className="betta-swim-bubble bubble-a" cx="204" cy="64" r="3.2" />
          <circle className="betta-swim-bubble bubble-b" cx="196" cy="54" r="2.2" />
          <circle className="betta-swim-bubble bubble-c" cx="186" cy="46" r="1.7" />
        </g>
      )}
    </svg>
  );
}
