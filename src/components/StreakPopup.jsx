import Mascot from './Mascot';
import './StreakPopup.css';

export default function StreakPopup({ streak, onContinue }) {
  return (
    <div className="streak-popup">
      <div className="streak-popup-card">
        <Mascot state="streak" size={200} />
        <p className="streak-popup-tag">{streak} in a row!</p>
        <h2 className="streak-popup-title">You're on fire! 🔥</h2>
        <button type="button" className="btn-3d" onClick={onContinue}>
          Keep going
        </button>
      </div>
    </div>
  );
}
