import React, { useState } from 'react';

export default function HomeScreen({
  sandhis,
  language,
  setLanguage,
  onSandhiSelect,
  isInstalled,
  updateAvailable,
  deferredPrompt,
  handleRefresh
}) {
  const [showInstallModal, setShowInstallModal] = useState(false);

  // Trigger PWA installation for Android/Desktop
  const triggerAndroidInstall = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted the install prompt');
        }
      });
    }
  };

  // Check if iOS
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

  return (
    <div className="home-screen-container">

      {/* Safe Area + Floating corner buttons */}
      <div className="home-safe-area">
        {/* Top-Left: Install Button */}
        {!isInstalled ? (
          <button
            className="home-corner-btn home-corner-left"
            onClick={() => setShowInstallModal(true)}
            title="Install App"
          >
            <span className="corner-icon">📥</span>
            <span className="corner-label">Install</span>
          </button>
        ) : (
          <div />
        )}

        {/* Top-Right: Refresh Button */}
        <button
          className="home-corner-btn home-corner-right"
          onClick={handleRefresh}
          title="Check for updates / Refresh"
        >
          <span className={`corner-icon ${updateAvailable ? 'animate-sync' : ''}`}>🔄</span>
          <span className="corner-label">Refresh</span>
        </button>
      </div>

      {/* Main Branding Section */}
      <div className="home-branding">
        <div className="home-logo-wrapper">
          <img src="./icons/icon-192.png" alt="e-HKS Logo" className="home-logo" />
        </div>
        <div className="home-welcome-text">welcome to</div>
        <h1 className="home-app-title"><span className="title-e">e</span>-HKS</h1>
        <p className="home-app-subtitle">HARI KATHAAMRUTA SAARA DIGITAL COMPANION</p>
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

      {/* Grid of Sandhis */}
      <div className="home-sandhis-section">
        <h2 className="home-section-title">Select Sandhi</h2>
        <div className="home-sandhis-grid">
          {sandhis.map((s) => (
            <div
              key={s.id}
              className="home-sandhi-card"
              onClick={() => onSandhiSelect(s.id)}
            >
              <div className="home-sandhi-num">{s.id}</div>
              <div className="home-sandhi-title">
                {s.titles[language] || s.titles.kn}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PWA Install Instructions Modal */}
      {showInstallModal && (
        <div className="modal-overlay" onClick={() => setShowInstallModal(false)}>
          <div className="modal-content install-instructions-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Install <span style={{ fontStyle: 'italic' }}>e</span>-HKS</h3>
              <button className="btn-close" onClick={() => setShowInstallModal(false)}>&times;</button>
            </div>

            <div className="install-modal-body">
              <p className="install-intro-text">
                Install <strong><em>e</em>-HKS</strong> on your device to enjoy full screen offline access, fast chanting speeds, and a complete app experience.
              </p>

              {/* Android / Desktop Install Prompt */}
              {!isIOS ? (
                <div className="install-platform-box">
                  <div className="platform-title">🤖 Android &amp; Desktop Install</div>
                  <p className="platform-desc">
                    Tap the button below to install the application instantly onto your device's home screen.
                  </p>
                  <button
                    className="btn-control install-now-btn"
                    onClick={triggerAndroidInstall}
                    disabled={!deferredPrompt}
                  >
                    {deferredPrompt ? '📲 Install Now' : 'App already installed or prompt unavailable'}
                  </button>
                </div>
              ) : null}

              {/* iOS Instructions */}
              <div className="install-platform-box ios-install-box">
                <div className="platform-title">🍏 iOS Safari Install (iPhone / iPad)</div>
                <p className="platform-desc">
                  Apple does not support one-click web app installation. Please follow these simple steps:
                </p>
                <ol className="ios-steps-list">
                  <li>Open this app in the <strong>Safari browser</strong>.</li>
                  <li>Tap the <strong>Share</strong> button <span className="inline-icon">📤</span> in Safari's bottom toolbar.</li>
                  <li>Scroll down and tap <strong>Add to Home Screen</strong> <span className="inline-icon">➕</span>.</li>
                  <li>Tap <strong>Add</strong> in the top-right corner. The app icon will appear on your home screen!</li>
                </ol>
              </div>
            </div>

            <div className="install-modal-footer">
              <button className="btn-control close-modal-btn" onClick={() => setShowInstallModal(false)}>
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
