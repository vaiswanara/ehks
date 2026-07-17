import React from 'react';

export default function HomeScreen({
  language,
  setLanguage,
  isInstalled,
  onInstallClick,
  handleRefresh,
  updateAvailable,
  t,
  onStartClick
}) {
  return (
    <div className="home-screen-container">
      {/* Row 1: Actions row at the top corners */}
      <div className="home-top-actions-row">
        <div className="home-action-left">
          {!isInstalled && onInstallClick && (
            <button 
              className="btn-header-flat" 
              onClick={onInstallClick}
              title={t.install || 'Install'}
            >
              <span>📥</span>
              <span className="flat-btn-label">{t.install || 'Install'}</span>
            </button>
          )}
        </div>
        <div className="home-action-right">
          {handleRefresh && (
            <button 
              className="btn-header-flat" 
              onClick={handleRefresh}
              title={t.refresh || 'Refresh'}
            >
              <span className={updateAvailable ? 'animate-sync' : ''} style={{ display: 'inline-block' }}>🔄</span>
              <span className="flat-btn-label">{t.refresh || 'Refresh'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Branding Section */}
      <div className="home-branding">
        <div className="home-logo-wrapper">
          <img 
            src="./icons/icon-192.png" 
            alt={`${import.meta.env.VITE_APP_SHORT_TITLE_PREFIX || 'e'}-${import.meta.env.VITE_APP_SHORT_TITLE || 'HKS'} Logo`} 
            className="home-logo" 
          />
        </div>
        <div className="home-welcome-text">welcome to</div>
        <h1 className="home-app-title">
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
      <div className="home-lang-section">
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
      <div className="home-start-section">
        <button className="home-start-btn" onClick={onStartClick}>
          Start
        </button>
      </div>
    </div>
  );
}
