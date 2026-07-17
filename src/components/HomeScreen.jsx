import React from 'react';

export default function HomeScreen({
  language,
  setLanguage,
  onStartClick
}) {
  return (
    <div className="home-screen-container" style={{ paddingTop: '0.2rem' }}>
      {/* Main Branding Section */}
      <div className="home-branding" style={{ gap: '0.5rem' }}>
        <div className="home-logo-wrapper" style={{ marginTop: '0' }}>
          <img 
            src="./icons/icon-192.png" 
            alt={`${import.meta.env.VITE_APP_SHORT_TITLE_PREFIX || 'e'}-${import.meta.env.VITE_APP_SHORT_TITLE || 'HKS'} Logo`} 
            className="home-logo" 
            style={{ width: '100px', height: '100px' }}
          />
        </div>
        <div className="home-welcome-text" style={{ marginTop: '0' }}>welcome to</div>
        <h1 className="home-app-title" style={{ fontSize: '2.2rem' }}>
          {import.meta.env.VITE_APP_SHORT_TITLE_PREFIX !== '' && (
            <span className="title-e">{import.meta.env.VITE_APP_SHORT_TITLE_PREFIX !== undefined ? import.meta.env.VITE_APP_SHORT_TITLE_PREFIX : 'e'}</span>
          )}
          {import.meta.env.VITE_APP_SHORT_TITLE_PREFIX !== '' ? `-${import.meta.env.VITE_APP_SHORT_TITLE || 'HKS'}` : (import.meta.env.VITE_APP_SHORT_TITLE || 'HKS')}
        </h1>
        <p className="home-app-subtitle">
          Welcome to {(import.meta.env.VITE_APP_TITLE_EN || 'Hari Kathaamruta Saara').toUpperCase()} DIGITAL COMPANION
        </p>
      </div>

      {/* Language Selection Row */}
      <div className="home-lang-section" style={{ padding: '1rem', gap: '0.5rem' }}>
        <div className="home-lang-instruction">Choose Script / ಭಾಷೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ</div>
        <div className="home-lang-buttons">
          <button
            className={`btn-control lang-opt-btn ${language === 'kn' ? 'active' : ''}`}
            onClick={() => setLanguage('kn')}
          >
            ಕನ್ನಡ
          </button>
          <button
            className={`btn-control lang-opt-btn ${language === 'te' ? 'active' : ''}`}
            onClick={() => setLanguage('te')}
          >
            తెలుగు
          </button>
          <button
            className={`btn-control lang-opt-btn ${language === 'de' ? 'active' : ''}`}
            onClick={() => setLanguage('de')}
          >
            देवनागरी
          </button>
        </div>
      </div>

      {/* Start Button */}
      <div className="home-start-section" style={{ marginTop: '0.5rem' }}>
        <button className="home-start-btn" onClick={onStartClick} style={{ padding: '0.6rem 3rem' }}>
          Start
        </button>
      </div>
    </div>
  );
}
