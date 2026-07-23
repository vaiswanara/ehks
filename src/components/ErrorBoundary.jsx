import React from 'react';

const errorTranslations = {
  kn: {
    title: 'ಅಪ್ಲಿಕೇಶನ್ ನವೀಕರಣ / ದೋಷ',
    message: 'ಹೊಸ ಅಪ್‌ಡೇಟ್ ಲಭ್ಯವಿದೆ ಅಥವಾ ಪುಟವನ್ನು ಲೋಡ್ ಮಾಡುವಾಗ ದೋಷ ಸಂಭವಿಸಿದೆ. ಇತ್ತೀಚಿನ ಆವೃತ್ತಿಯನ್ನು ಲೋಡ್ ಮಾಡಲು ದಯವಿಟ್ಟು ರೀಲೋಡ್ ಮಾಡಿ.',
    button: 'ಪುಟವನ್ನು ರೀಲೋಡ್ ಮಾಡಿ'
  },
  te: {
    title: 'అప్లికేషన్ అప్‌డేట్ / లోపం',
    message: 'కొత్త అప్‌డేట్ అందుబాటులో ఉంది లేదా లోడ్ చేయడంలో లోపం జరిగింది. తాజా వెర్షన్ లోడ్ చేయడానికి దయచేసి పేజీని రీలోడ్ చేయండి.',
    button: 'పేజీని రీలోడ్ చేయి'
  },
  de: {
    title: 'एप्लिकेशन अपडेट / त्रुटि',
    message: 'नया अपडेट उपलब्ध है या लोड करने में कोई त्रुटि हुई है। नवीनतम संस्करण लोड करने के लिए कृपया पेज को रीलोड करें।',
    button: 'पेज रीलोड करें'
  },
  en: {
    title: 'Application Update / Error',
    message: 'A new update is available or a temporary error occurred. Please reload the page to load the latest version.',
    button: 'Reload Page'
  }
};

const getLanguage = () => {
  try {
    const saved = localStorage.getItem('has_lang');
    if (saved && errorTranslations[saved]) return saved;
  } catch (e) {}
  
  if (navigator.language) {
    const code = navigator.language.split('-')[0];
    if (errorTranslations[code]) return code;
  }
  return 'kn'; // Default to Kannada
};

export const handleHardReload = () => {
  if ('serviceWorker' in navigator) {
    caches.keys().then((keys) => {
      return Promise.all(keys.map(key => caches.delete(key)));
    }).then(() => {
      window.location.reload();
    }).catch((err) => {
      console.error('Failed to clear cache, reloading anyway:', err);
      window.location.reload();
    });
  } else {
    window.location.reload();
  }
};

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[React Error Boundary] Caught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      const lang = getLanguage();
      const t = errorTranslations[lang];

      return (
        <div style={styles.container}>
          {/* Inject style block to handle CSS animations and media queries */}
          <style dangerouslySetInnerHTML={{ __html: styles.cssRules }} />
          
          <div style={styles.card} className="error-card">
            <div style={styles.logoWrapper}>
              <img 
                src="./icons/icon-192.png" 
                alt="App Logo" 
                style={styles.logo}
                className="error-logo"
                onError={(e) => {
                  e.target.style.display = 'none'; // hide logo if missing/broken
                }}
              />
            </div>
            
            <h1 style={styles.title}>{t.title}</h1>
            <p style={styles.message}>{t.message}</p>
            
            {this.state.error && (
              <details style={styles.details}>
                <summary style={styles.summary}>Error Details</summary>
                <pre style={styles.pre}>{this.state.error.toString()}</pre>
              </details>
            )}

            <button 
              onClick={handleHardReload}
              style={styles.button}
              className="error-reload-btn"
            >
              {t.button}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Premium inline styles with automatic CSS injections for responsive styling and keyframes
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100vw',
    height: '100vh',
    backgroundColor: 'var(--bg-primary, #FAF7F2)',
    fontFamily: 'var(--font-en, "Inter", sans-serif)',
    padding: '1.5rem',
    boxSizing: 'border-box'
  },
  card: {
    width: '100%',
    maxWidth: '440px',
    backgroundColor: 'var(--bg-card, #FFFFFF)',
    border: '1px solid var(--border-color, #E2DACB)',
    borderRadius: '24px',
    padding: '2.5rem',
    boxShadow: '0 12px 40px var(--shadow-color, rgba(92, 29, 36, 0.08))',
    textAlign: 'center',
    boxSizing: 'border-box',
    animation: 'slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards'
  },
  logoWrapper: {
    width: '110px',
    height: '110px',
    margin: '0 auto 1.5rem',
    borderRadius: '50%',
    backgroundColor: 'var(--bg-secondary, #F3EFE7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    border: '2px solid var(--gold, #D4AF37)',
    boxShadow: '0 4px 15px var(--gold-glow, rgba(212, 175, 55, 0.2))',
    boxSizing: 'border-box'
  },
  logo: {
    width: '90px',
    height: '90px',
    borderRadius: '50%',
    objectFit: 'cover'
  },
  title: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: 'var(--accent, #5C1D24)',
    marginBottom: '1rem',
    letterSpacing: '0.5px'
  },
  message: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary, #5C554D)',
    lineHeight: '1.6',
    marginBottom: '2rem'
  },
  details: {
    textAlign: 'left',
    marginBottom: '1.5rem',
    backgroundColor: 'var(--bg-secondary, #F3EFE7)',
    borderRadius: '8px',
    padding: '0.6rem 1rem',
    border: '1px solid var(--border-color, #E2DACB)'
  },
  summary: {
    fontSize: '0.8rem',
    fontWeight: '600',
    color: 'var(--accent, #5C1D24)',
    cursor: 'pointer',
    outline: 'none'
  },
  pre: {
    fontSize: '0.75rem',
    color: 'var(--text-primary, #3E161A)',
    overflowX: 'auto',
    whiteSpace: 'pre-wrap',
    marginTop: '0.5rem',
    fontFamily: 'monospace'
  },
  button: {
    width: '100%',
    padding: '0.9rem 1.5rem',
    backgroundColor: 'var(--accent, #5C1D24)',
    color: 'var(--bg-primary, #FAF7F2)',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 4px 14px var(--shadow-color, rgba(92, 29, 36, 0.2))',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease'
  },
  cssRules: `
    @keyframes slideUpFade {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .error-reload-btn:hover {
      transform: translateY(-2px);
      filter: brightness(1.1);
      box-shadow: 0 6px 20px var(--shadow-color, rgba(92, 29, 36, 0.3));
    }
    .error-reload-btn:active {
      transform: translateY(1px);
    }
    .error-logo {
      animation: logoPulse 4s ease-in-out infinite;
    }
    @keyframes logoPulse {
      0%, 100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.04);
      }
    }
    @media (max-width: 480px) {
      .error-card {
        padding: 1.75rem !important;
        border-radius: 16px !important;
      }
    }
  `
};
