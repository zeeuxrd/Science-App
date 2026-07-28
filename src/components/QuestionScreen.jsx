import { useEffect, useState } from 'react';
import Mascot from './Mascot';
import AnswerOverlay from './AnswerOverlay';
import StreakPopup from './StreakPopup';
import HintModal from './HintModal';
import './QuestionScreen.css';

export default function QuestionScreen({
  topic,
  questionIndex,
  question,
  selectedIndex,
  isCorrect,
  streak,
  showHint,
  showStreakPopup,
  onAnswer,
  onNext,
  onShowHint,
  onHideHint,
  onDismissStreak,
  onBack,
}) {
  const [eliminated, setEliminated] = useState(null);
  const [pendingIndex, setPendingIndex] = useState(null);

  useEffect(() => {
    setEliminated(null);
    setPendingIndex(null);
  }, [questionIndex]);

  const total = topic.questions.length;
  const answered = selectedIndex !== null;
  const progressPercent = Math.round((questionIndex / total) * 100);

  function handleHint() {
    if (eliminated === null) {
      const wrongIndexes = question.options
        .map((_, i) => i)
        .filter((i) => i !== question.correctIndex);
      setEliminated(wrongIndexes[Math.floor(Math.random() * wrongIndexes.length)]);
    }
    onShowHint();
  }

  function handleConfirm() {
    if (pendingIndex !== null) onAnswer(pendingIndex);
  }

  return (
    <div className="question-screen">
      <div className="question-header">
        <button type="button" className="question-close" onClick={onBack} aria-label="Exit quiz">
          ×
        </button>
        <div className="question-progress-track">
          <div className="question-progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      <div className="question-mascot-container">
        <div className="question-mascot">
          <Mascot state="thinking" size={156} />
        </div>
        <div className="thinking-bubble" aria-label="Thinking mascot">
          <div className="thought-circle thought-circle-small" />
          <div className="thought-circle thought-circle-medium" />
          <div className="thinking-bubble-cloud">
            <span className="thinking-text">Hmm...</span>
            <div className="thinking-dots">
              <span className="animated-dot" />
              <span className="animated-dot" />
              <span className="animated-dot" />
            </div>
          </div>
        </div>
      </div>

      <p className="question-topic-label">{topic.name}</p>
      <p className="question-text">{question.question}</p>

      <div className="question-options">
        {question.options.map((option, index) => {
          let variant = '';
          if (answered) {
            if (index === question.correctIndex) variant = 'option-correct';
            else if (index === selectedIndex) variant = 'option-wrong';
            else variant = 'option-muted';
          } else if (index === eliminated) {
            variant = 'option-eliminated';
          } else if (index === pendingIndex) {
            variant = 'option-selected';
          }
          const image = question.optionImages?.[index];
          return (
            <button
              key={option}
              type="button"
              className={`question-option ${variant}`}
              onClick={() => !answered && index !== eliminated && setPendingIndex(index)}
              disabled={answered || index === eliminated}
            >
              {image && <img src={image} alt="" className="question-option-image" />}
              <span className="question-option-label">{option}</span>
            </button>
          );
        })}
      </div>

      {!answered && (
        <button type="button" className="question-hint-btn" onClick={handleHint}>
          Hint
        </button>
      )}

      {!answered && (
        <button
          type="button"
          className="question-confirm-btn"
          onClick={handleConfirm}
          disabled={pendingIndex === null}
        >
          Continue
        </button>
      )}

      {answered && (
        <AnswerOverlay isCorrect={isCorrect} explanation={question.explanation} onContinue={onNext} />
      )}

      {showStreakPopup && <StreakPopup streak={streak} onContinue={onDismissStreak} />}

      {showHint && eliminated !== null && (
        <HintModal eliminatedOption={question.options[eliminated]} onClose={onHideHint} />
      )}
    </div>
  );
}
