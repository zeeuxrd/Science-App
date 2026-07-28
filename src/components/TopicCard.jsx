import './TopicCard.css';

const TOPIC_MASCOT = {
  green: { shape: 'blob', color: 'green' },
  blue: { shape: 'blob', color: 'blue' },
  coral: { shape: 'blob', color: 'coral' },
  gold: { shape: 'star', color: 'gold' },
};

export default function TopicCard({ topic, bestScore = 0, onSelect }) {
  const total = topic.questions.length;

  return (
    <button
      type="button"
      className={`topic-card topic-card-${topic.color}`}
      onClick={() => !topic.comingSoon && onSelect(topic.id)}
      disabled={topic.comingSoon}
    >
      <div className="topic-card-mascot">
        {topic.icon ? (
          <img src={topic.icon} alt="" className="topic-card-icon-image" />
        ) : (
          <span
            className={`topic-mini-shape topic-mini-shape-${TOPIC_MASCOT[topic.color].shape} mascot-color-${TOPIC_MASCOT[topic.color].color}`}
          />
        )}
      </div>
      <h3 className="topic-card-title">{topic.name}</h3>
      {topic.comingSoon ? (
        <span className="topic-card-status">Coming soon</span>
      ) : (
        <span className="topic-card-status">
          Best {bestScore}/{total}
        </span>
      )}
    </button>
  );
}
