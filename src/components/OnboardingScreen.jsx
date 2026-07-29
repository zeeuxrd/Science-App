import heroImage from '../assets/mascots/hero-image.png';
import './OnboardingScreen.css';

export default function OnboardingScreen({ onFinish }) {
  return (
    <div className="onboarding-screen">
      <div className="onboarding-card">
        {/* Top Header Section (Branding + Subtitle + Continue Button) */}
        <div className="onboarding-header">
          <h1 className="sci-buddy-title">Sci-buddy</h1>
          <p className="sci-buddy-subtitle">No more more boring lessons</p>

          {/* Action Button positioned above the hero graphic */}
          <div className="onboarding-action">
            <button type="button" className="sci-buddy-continue-btn" onClick={onFinish}>
              Continue
            </button>
          </div>
        </div>

        {/* Lower Hero Illustration Section */}
        <div className="onboarding-hero-section">
          <img
            src={heroImage}
            alt="Sci-buddy mascots studying science"
            className="onboarding-hero-image"
          />
        </div>
      </div>
    </div>
  );
}
