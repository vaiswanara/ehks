import React from 'react';

export default function HomeScreen({
  language,
  setLanguage,
  onStartClick,
  version,
  gitBuild,
  openPrivacyModal
}) {
  return (
    <div className="home-screen-container" style={{ paddingTop: '0.5rem' }}>
      {/* Main Branding Section */}
      <div className="home-branding" style={{ gap: '0.6rem' }}>
        <div className="home-logo-wrapper" style={{ marginTop: '0.2rem' }}>
          <img 
            src="./icons/icon.svg" 
            alt={`${import.meta.env.VITE_APP_SHORT_TITLE_PREFIX || 'e'}-${import.meta.env.VITE_APP_SHORT_TITLE || 'HKS'} Logo`} 
            className="home-logo" 
            style={{ width: '96px', height: '96px' }}
            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = './icons/icon-192.png'; }}
          />
        </div>
        <h1 className="home-app-title" style={{ fontSize: '2.4rem' }}>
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
      <div className="home-lang-section" style={{ padding: '1rem', gap: '0.6rem' }}>
        <div className="home-lang-instruction">Choose Script</div>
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
          {/*
          <button
            className={`btn-control lang-opt-btn ${language === 'ta' ? 'active' : ''}`}
            onClick={() => setLanguage('ta')}
          >
            தமிழ்
          </button>
          <button
            className={`btn-control lang-opt-btn ${language === 'ml' ? 'active' : ''}`}
            onClick={() => setLanguage('ml')}
          >
            മലയാളം
          </button>
          <button
            className={`btn-control lang-opt-btn ${language === 'en' ? 'active' : ''}`}
            onClick={() => setLanguage('en')}
          >
            English
          </button>
          */}
        </div>
      </div>

      {/* Start Button & Version Display */}
      <div className="home-start-section" style={{ marginTop: '0.8rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem' }}>
        <button className="home-start-btn" onClick={onStartClick} style={{ padding: '0.7rem 3.5rem' }}>
          Start
        </button>
        {(version || gitBuild) && (
          <div
            className="app-version-display"
            style={{
              fontSize: '0.65rem',
              color: 'var(--text-secondary)',
              opacity: 0.55,
              fontWeight: 500,
              marginTop: '0.1rem',
              letterSpacing: '0.03rem',
              textAlign: 'center'
            }}
          >
            {version && <div>Version {version}</div>}
            {gitBuild && <div>git build: {gitBuild}</div>}
          </div>
        )}
        {openPrivacyModal && (
          <button
            className="btn-control"
            onClick={openPrivacyModal}
            style={{
              fontSize: '0.72rem',
              padding: '0.2rem 0.6rem',
              marginTop: '0.4rem',
              opacity: 0.8,
              borderRadius: '12px'
            }}
          >
            🛡️ Privacy & Audio Disclaimer
          </button>
        )}
      </div>
    </div>
  );
}
