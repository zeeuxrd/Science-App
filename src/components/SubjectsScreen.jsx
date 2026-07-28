import { Bell } from 'lucide-react';
import TopicCard from './TopicCard';
import treasureChest from '../assets/dashboard/treasure-chest.png';
import './SubjectsScreen.css';

export default function SubjectsScreen({ topics, bestScores, onSelectTopic, onDailyChallenge }) {
  return (
    <div className="subjects-screen">
      <header className="subjects-header">
        <div className="subjects-header-text">
          <h1 className="subjects-greeting">Hello Explorer</h1>
          <p className="subjects-subgreeting">Let's play, learn, and have fun!</p>
        </div>
        <button type="button" className="subjects-bell" aria-label="Notifications">
          <Bell size={20} strokeWidth={2.5} />
        </button>
      </header>

      <button type="button" className="daily-challenge" onClick={onDailyChallenge}>
        <div className="daily-challenge-text">
          <h2 className="daily-challenge-title">Daily Science Quest</h2>
          <p className="daily-challenge-copy">Solve today's mystery & earn 5 bonus stars!</p>
          <span className="daily-challenge-cta">Start Quest →</span>
        </div>
        <img src={treasureChest} alt="" className="daily-challenge-chest" />
      </button>

      <h2 className="subjects-section-title">Categories</h2>
      <div className="subjects-grid">
        {topics.map((topic) => (
          <TopicCard
            key={topic.id}
            topic={topic}
            bestScore={bestScores[topic.id] || 0}
            onSelect={onSelectTopic}
          />
        ))}
      </div>
    </div>
  );
}
