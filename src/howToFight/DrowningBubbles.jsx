import { DROWNING_BUBBLES } from './howToFightContent.js';

export default function DrowningBubbles({ visible = true, bubbles = DROWNING_BUBBLES }) {
  if (!visible) return null;

  return (
    <div className="drowning-bubbles-only" aria-hidden="true">
      {bubbles.map((bubble) => (
        <span
          key={bubble.id}
          className="drowning-bubble"
          style={{
            left: bubble.left,
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            animationDelay: bubble.delay,
            animationDuration: bubble.duration,
          }}
        />
      ))}
    </div>
  );
}
