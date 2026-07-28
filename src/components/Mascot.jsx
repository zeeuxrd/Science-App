import { mascotStates } from '../data/mascotStates';
import './Mascot.css';

// Renders the mascot for a given state. Reads only from the single
// `mascotStates` config — when real Luma-generated images are dropped into
// each state's `src` field, this component needs zero changes.
export default function Mascot({ state = 'idle', size = 120, className = '' }) {
  const config = mascotStates[state] || mascotStates.idle;

  if (config.video) {
    return (
      <video
        src={config.video}
        poster={config.src}
        width={size}
        height={size}
        autoPlay
        loop
        muted
        playsInline
        aria-label={config.label}
        className={`mascot mascot-bounce ${className}`}
      />
    );
  }

  if (config.src) {
    return (
      <img
        src={config.src}
        alt={config.label}
        width={size}
        height={size}
        className={`mascot mascot-bounce ${className}`}
      />
    );
  }

  return (
    <div className={`mascot mascot-bounce mascot-placeholder ${className}`} style={{ width: size, height: size }}>
      <div className={`mascot-shape mascot-shape-${config.shape} mascot-color-${config.color}`}>
        <div className="mascot-face">
          <span className="mascot-eye" />
          <span className="mascot-eye" />
          <span className={`mascot-mouth mascot-mouth-${state}`} />
        </div>
      </div>
      <span className="mascot-label">{config.label}</span>
    </div>
  );
}
