import React from 'react';

export default function HomeScreen({
  language,
  setLanguage
}) {
  return (
    <div className="home-screen-container">

      {/* Main Branding Section */}
      <div className="home-branding">
        <div className="home-logo-wrapper">
          <img src="./icons/icon-192.png" alt={`${import.meta.env.VITE_APP_SHORT_TITLE_PREFIX || 'e'}-${import.meta.env.VITE_APP_SHORT_TITLE || 'HKS'} Logo`} className="home-logo" />
        </div>
        <div className="home-welcome-text">welcome to</div>
        <h1 className="home-app-title">
          {import.meta.env.VITE_APP_SHORT_TITLE_PREFIX !== '' && (
            <span className="title-e">{import.meta.env.VITE_APP_SHORT_TITLE_PREFIX !== undefined ? import.meta.env.VITE_APP_SHORT_TITLE_PREFIX : 'e'}</span>
          )}
          {import.meta.env.VITE_APP_SHORT_TITLE_PREFIX !== '' ? `-${import.meta.env.VITE_APP_SHORT_TITLE || 'HKS'}` : (import.meta.env.VITE_APP_SHORT_TITLE || 'HKS')}
        </h1>
        <p className="home-app-subtitle">{(import.meta.env.VITE_APP_TITLE_EN || 'Hari Kathaamruta Saara').toUpperCase()} DIGITAL COMPANION</p>
      </div>

      {/* Language Selection Row */}
      <div className="home-lang-section">
        <div className="home-lang-instruction">Choose Script / ಭาಷೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ</div>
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
    </div>
  );
}
