import navHome3D from '../assets/dashboard/nav-home-3d.png';
import navFire3D from '../assets/dashboard/nav-fire-3d.png';
import navChat3D from '../assets/dashboard/nav-chat-3d.png';
import treasureChest from '../assets/dashboard/treasure-chest.png';
import './BottomNav.css';

export default function BottomNav({ active = 'home', onHome, onQuickPlay, badgeCount = 0 }) {
  return (
    <nav className="bottom-nav">
      <button
        type="button"
        className={`bottom-nav-icon-btn ${active === 'home' ? 'bottom-nav-icon-btn-active' : ''}`}
        onClick={onHome}
        aria-label="Home"
      >
        <img src={navHome3D} alt="Home" className="bottom-nav-3d-icon" />
      </button>

      <button type="button" className="bottom-nav-icon-btn" onClick={onQuickPlay} aria-label="Quick play a random topic">
        <img src={treasureChest} alt="Quick Play" className="bottom-nav-3d-icon" />
        {badgeCount > 0 && <span className="bottom-nav-badge-count">{badgeCount}</span>}
      </button>

      <button type="button" className="bottom-nav-icon-btn" aria-label="Streak">
        <img src={navFire3D} alt="Streak" className="bottom-nav-3d-icon" />
      </button>
n    
      <button type="button" className="bottom-nav-icon-btn" aria-label="Chat">
        <img src={navChat3D} alt="Chat" className="bottom-nav-3d-icon" />
      </button>
    </nav>
  );
}
