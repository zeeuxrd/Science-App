import Mascot from './Mascot';
import './HintModal.css';

export default function HintModal({ eliminatedOption, onClose }) {
  return (
    <div className="hint-modal">
      <div className="hint-modal-card">
        <button type="button" className="hint-modal-close" onClick={onClose} aria-label="Close hint">
          ×
        </button>
        <Mascot state="hint" size={255} />
        <h2 className="hint-modal-title">Here's a Science Clue!</h2>
        <p className="hint-modal-text">
          It's definitely not <strong>{eliminatedOption}</strong> — try another answer!
        </p>
        <button type="button" className="btn-3d" onClick={onClose}>
          Got it
        </button>
      </div>
    </div>
  );
}
