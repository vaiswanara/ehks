import React from 'react';

// Translations for Settings Modal UI
const t = {
  kn: {
    title: 'ಸಂಯೋಜನೆಗಳು (Settings)',
    language: 'ಭಾಷೆ (Language)',
    theme: 'ಥೀಮ್ (Theme)',
    viewMode: 'ವೀಕ್ಷಣೆ ಮೋಡ್ (View Mode)',
    light: 'ಲೈಟ್',
    dark: 'ಡಾರ್ಕ್',
    scroll: 'ಸ್ಕ್ರೋಲ್ ವ್ಯೂ',
    focus: 'ಫೋಕಸ್ ಮೋಡ್'
  },
  te: {
    title: 'సెట్టింగ్స్ (Settings)',
    language: 'భాష (Language)',
    theme: 'థీమ్ (Theme)',
    viewMode: 'వీక్షణ మోడ్ (View Mode)',
    light: 'లైట్',
    dark: 'డార్క్',
    scroll: 'స్క్రోల్ వ్యూ',
    focus: 'ఫోకస్ మోడ్'
  },
  en: {
    title: 'Settings',
    language: 'Language',
    theme: 'Theme',
    viewMode: 'View Mode',
    light: 'Light',
    dark: 'Dark',
    scroll: 'Scroll View',
    focus: 'Focus Mode'
  }
};

export default function SettingsModal({
  isOpen,
  onClose,
  theme,
  setTheme,
  language,
  setLanguage,
  viewMode,
  setViewMode,
  showToast,
  openPrivacyModal
}) {
  if (!isOpen) return null;

  const langText = t['en']; // UI always in English

  const handleLangChange = (lang) => {
    setLanguage(lang);
    
    // Fire localized toast message (always in English)
    const msg = {
      kn: 'Language changed: Kannada',
      te: 'Language changed: Telugu',
      de: 'Language changed: Devanagari',
      ta: 'Language changed: Tamil',
      ml: 'Language changed: Malayalam',
      en: 'Language changed: English'
    };
    if (showToast) showToast(msg[lang]);
  };

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
  };

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '400px' }}>
        
        {/* Modal Header */}
        <div className="modal-header">
          <h3>{langText.title}</h3>
          <button className="btn-close" onClick={onClose}>&times;</button>
        </div>
        
        {/* Settings Body */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '0.5rem 0' }}>
          
          {/* Language Selection option */}
          <div className="settings-option-group">
            <div className="settings-option-title">{langText.language}</div>
            <div className="settings-lang-grid">
              <button 
                className={`btn-control ${language === 'kn' ? 'active' : ''}`}
                onClick={() => handleLangChange('kn')}
              >
                ಕನ್ನಡ
              </button>
              <button 
                className={`btn-control ${language === 'te' ? 'active' : ''}`}
                onClick={() => handleLangChange('te')}
              >
                తెలుగు
              </button>
              <button 
                className={`btn-control ${language === 'de' ? 'active' : ''}`}
                onClick={() => handleLangChange('de')}
              >
                देवनागरी
              </button>
              {/*
              <button 
                className={`btn-control ${language === 'ta' ? 'active' : ''}`}
                onClick={() => handleLangChange('ta')}
              >
                தமிழ்
              </button>
              <button 
                className={`btn-control ${language === 'ml' ? 'active' : ''}`}
                onClick={() => handleLangChange('ml')}
              >
                മലയാളം
              </button>
              <button 
                className={`btn-control ${language === 'en' ? 'active' : ''}`}
                onClick={() => handleLangChange('en')}
              >
                English
              </button>
              */}
            </div>
          </div>
          
          {/* Theme Selection option */}
          <div className="settings-option-group">
            <div className="settings-option-title">{langText.theme}</div>
            <div className="settings-btn-grid">
              <button 
                className={`btn-control ${theme === 'light' ? 'active' : ''}`}
                onClick={() => handleThemeChange('light')}
              >
                ☀️ {langText.light}
              </button>
              <button 
                className={`btn-control ${theme === 'dark' ? 'active' : ''}`}
                onClick={() => handleThemeChange('dark')}
              >
                🌙 {langText.dark}
              </button>
            </div>
          </div>
          
          {/* View Mode Selection option */}
          <div className="settings-option-group" style={{ marginBottom: 0 }}>
            <div className="settings-option-title">{langText.viewMode}</div>
            <div className="settings-btn-grid">
              <button 
                className={`btn-control ${viewMode === 'scroll' ? 'active' : ''}`}
                onClick={() => handleViewModeChange('scroll')}
              >
                📜 {langText.scroll}
              </button>
              <button 
                className={`btn-control ${viewMode === 'focus' ? 'active' : ''}`}
                onClick={() => handleViewModeChange('focus')}
              >
                📖 {langText.focus}
              </button>
            </div>
          </div>

          {/* Privacy Policy / Audio Disclaimer button option */}
          {openPrivacyModal && (
            <div className="settings-option-group" style={{ marginBottom: 0, borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
              <button 
                className="btn-control"
                onClick={() => {
                  onClose();
                  openPrivacyModal();
                }}
                style={{
                  width: '100%',
                  padding: '0.6rem 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  fontWeight: 600,
                  fontSize: '0.88rem'
                }}
              >
                🛡️ Privacy & Audio Disclaimer
              </button>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}
