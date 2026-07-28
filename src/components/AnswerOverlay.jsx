import Mascot from './Mascot';
import Confetti from './Confetti';
import './AnswerOverlay.css';

export default function AnswerOverlay({ isCorrect, explanation, onContinue }) {
  return (
    <div className={`answer-overlay answer-overlay-${isCorrect ? 'correct' : 'wrong'}`}>
      {isCorrect && <Confetti />}
      <button type="button" className="answer-overlay-close" onClick={onContinue} aria-label="Continue">
        ×
      </button>

      <Mascot state={isCorrect ? 'correct' : 'wrong'} size={255} />

      <h2 className="answer-overlay-title">{isCorrect ? 'Correct!' : 'Nice try!'}</h2>
      <p className="answer-overlay-explanation">{explanation}</p>

      <button
        type="button"
        className="btn-3d"
        onClick={onContinue}
      >
        Continue
      </button>
    </div>
  );
}
