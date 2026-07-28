import React, { useState } from 'react';
import firstOnboardingVideo from '../assets/mascots/firs-onboarding-animation.mp4';
import onboardingMascotVideo from '../assets/mascots/onboarding-mascot.mp4';
import './OnboardingScreen.css';

export default function OnboardingScreen({ onFinish }) {
  const [page, setPage] = useState(1);

  const handleNext = () => {
    if (page === 1) {
      setPage(2);
    } else {
      onFinish();
    }
  };

  return (
    <div className="onboarding-screen">
      <div className={`onboarding-card onboarding-theme-${page}`}>
        {/* Top Header Bar with Indicators & Skip */}
        <div className="onboarding-top-bar">
          <div className="onboarding-dots">
            <span
              className={`headspace-dot ${page === 1 ? 'headspace-dot-active' : ''}`}
              onClick={() => setPage(1)}
            />
            <span
              className={`headspace-dot ${page === 2 ? 'headspace-dot-active' : ''}`}
              onClick={() => setPage(2)}
            />
          </div>

          <button type="button" className="onboarding-skip-link" onClick={onFinish}>
            Skip
          </button>
        </div>

        {/* Top 45% Text Area (Left-aligned Headline & Subtitle) */}
        <div className="onboarding-top-content">
          <h1 className="headspace-title">
            {page === 1 ? 'Discover the Wonders of Science' : 'Build Streaks & Master Science'}
          </h1>
          <p className="headspace-subtitle">
            {page === 1
              ? "Explore Animals, Space, Weather, and Plants with fun 3D questions. There's something for everyone."
              : 'Earn stars, unlock cool badges, and level up with your 3D Science Buddy by your side.'}
          </p>
        </div>





        {/* Bottom 55% Curved Dome Horizon Stage */}
        <div className="headspace-dome-stage">

          {/* Main Curved Colored Horizon Dome */}
          <div className="headspace-dome">
            {/* Mascot Video Stage */}
            <div className="dome-mascot-wrapper">
              <video
                src={page === 1 ? firstOnboardingVideo : onboardingMascotVideo}
                autoPlay
                loop
                muted
                playsInline
                className={`dome-mascot-video ${page === 2 ? 'mascot-flipped' : ''}`}
              />
            </div>

            {/* White Rounded Action Button */}
            <button type="button" className="headspace-action-btn" onClick={handleNext}>
              {page === 1 ? 'Continue →' : 'Start Exploring! →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
