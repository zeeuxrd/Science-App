import Mascot from './Mascot';
import Confetti from './Confetti';
import './ResultsScreen.css';

export default function ResultsScreen({ topic, score, isPerfect, onPlayAgain, onHome }) {
  const total = topic.questions.length;

  return (
    <div className="results-screen">
      {isPerfect && <Confetti />}
      <Mascot state="complete" size={255} />
      <p className="results-tag">{topic.name} complete!</p>
      <h1 className="results-score">
        {score}/{total}
      </h1>
      <p className="results-message">
        {isPerfect ? 'Amazing! You got every question right!' : 'Great job exploring — keep it up!'}
      </p>

      {isPerfect && <span className="results-badge">New badge earned!</span>}

      <div className="results-actions">
        <button type="button" className="btn-3d" onClick={onPlayAgain}>
          Play Again
        </button>
        <button type="button" className="btn-3d btn-outline" onClick={onHome}>
          Back Home
        </button>
      </div>
    </div>
  );
}
