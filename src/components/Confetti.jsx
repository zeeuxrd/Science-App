import './Confetti.css';

const COLORS = ['green', 'blue', 'gold', 'coral'];
const PIECES = Array.from({ length: 18 }, (_, i) => i);

export default function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {PIECES.map((i) => (
        <span
          key={i}
          className={`confetti-piece confetti-${COLORS[i % COLORS.length]}`}
          style={{
            left: `${(i * 137) % 100}%`,
            animationDelay: `${(i % 6) * 40}ms`,
          }}
        />
      ))}
    </div>
  );
}
