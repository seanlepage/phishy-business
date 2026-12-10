import { MARINE_SNOW } from '../AboutPhishing/aboutPhishingContent.js';

export default function WaterBackground() {
  return (
    <div className="fight-depth" aria-hidden="true">
      <div className="fight-depth-water" />
      <div className="fight-depth-abyss" />
      <div className="fight-depth-rays">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="fight-depth-surface" />
      <div className="fight-depth-snow">
        {MARINE_SNOW.map((flake) => (
          <span
            key={flake.id}
            className="fight-marine-snow"
            style={{
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
              '--drift': flake.drift,
            }}
          />
        ))}
      </div>
    </div>
  );
}
