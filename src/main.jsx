import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'

// Global reload page renderer for startup or asset loading errors
function showGlobalReloadPage(errorMessage) {
  if (document.getElementById('global-error-screen')) return;

  const root = document.getElementById('root');
  if (!root) return;

  let lang = 'kn';
  try {
    const saved = localStorage.getItem('has_lang');
    if (saved && ['kn', 'te', 'en', 'de'].includes(saved)) {
      lang = saved;
    } else if (navigator.language) {
      const code = navigator.language.split('-')[0];
      if (['kn', 'te', 'en', 'de'].includes(code)) {
        lang = code;
      }
    }
  } catch (e) {}

  const translations = {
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

  const t = translations[lang];

  const styleTag = document.createElement('style');
  styleTag.innerHTML = `
    @keyframes slideUpFade {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .error-reload-btn:hover {
      transform: translateY(-2px);
      filter: brightness(1.1);
      box-shadow: 0 6px 20px rgba(92, 29, 36, 0.3);
    }
    .error-reload-btn:active {
      transform: translateY(1px);
    }
    .error-logo {
      animation: logoPulse 4s ease-in-out infinite;
    }
    @keyframes logoPulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.04); }
    }
    @media (max-width: 480px) {
      .error-card {
        padding: 1.75rem !important;
        border-radius: 16px !important;
      }
    }
  `;
  document.head.appendChild(styleTag);

  root.innerHTML = `
    <div id="global-error-screen" style="display: flex; justify-content: center; align-items: center; width: 100vw; height: 100vh; background-color: var(--bg-primary, #FAF7F2); font-family: var(--font-en, 'Inter', sans-serif); padding: 1.5rem; box-sizing: border-box;">
      <div class="error-card" style="width: 100%; max-width: 440px; background-color: var(--bg-card, #FFFFFF); border: 1px solid var(--border-color, #E2DACB); border-radius: 24px; padding: 2.5rem; box-shadow: 0 12px 40px var(--shadow-color, rgba(92, 29, 36, 0.08)); text-align: center; box-sizing: border-box; animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;">
        <div style="width: 110px; height: 110px; margin: 0 auto 1.5rem; border-radius: 50%; background-color: var(--bg-secondary, #F3EFE7); display: flex; justify-content: center; align-items: center; border: 2px solid var(--gold, #D4AF37); box-shadow: 0 4px 15px var(--gold-glow, rgba(212, 175, 55, 0.2)); box-sizing: border-box;">
          <img class="error-logo" src="./icons/icon-192.png" alt="Logo" style="width: 90px; height: 90px; border-radius: 50%; object-fit: cover;" onerror="this.style.display='none';">
        </div>
        <h1 style="font-size: 1.5rem; font-weight: 700; color: var(--accent, #5C1D24); margin-bottom: 1rem; letter-spacing: 0.5px;">${t.title}</h1>
        <p style="font-size: 0.95rem; color: var(--text-secondary, #5C554D); line-height: 1.6; margin-bottom: 2rem;">${t.message}</p>
        <details style="text-align: left; margin-bottom: 1.5rem; background-color: var(--bg-secondary, #F3EFE7); border-radius: 8px; padding: 0.6rem 1rem; border: 1px solid var(--border-color, #E2DACB);">
          <summary style="font-size: 0.8rem; font-weight: 600; color: var(--accent, #5C1D24); cursor: pointer; outline: none;">Error Details</summary>
          <pre style="font-size: 0.75rem; color: var(--text-primary, #3E161A); overflow-x: auto; white-space: pre-wrap; margin-top: 0.5rem; font-family: monospace;">${errorMessage}</pre>
        </details>
        <button id="global-reload-btn" class="error-reload-btn" style="width: 100%; padding: 0.9rem 1.5rem; background-color: var(--accent, #5C1D24); color: var(--bg-primary, #FAF7F2); border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; box-shadow: 0 4px 14px var(--shadow-color, rgba(92, 29, 36, 0.2)); transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;">
          ${t.button}
        </button>
      </div>
    </div>
  `;

  document.getElementById('global-reload-btn').addEventListener('click', () => {
    if ('serviceWorker' in navigator) {
      caches.keys().then((keys) => {
        return Promise.all(keys.map(key => caches.delete(key)));
      }).then(() => {
        window.location.reload();
      }).catch(() => {
        window.location.reload();
      });
    } else {
      window.location.reload();
    }
  });
}

// Watch for chunk load failures and other module resolution issues
window.addEventListener('error', (event) => {
  const msg = event.message || '';
  if (
    msg.includes('chunk') || 
    msg.includes('Loading chunk') || 
    msg.includes('Loading CSS chunk') ||
    msg.includes('dynamically imported module') ||
    msg.includes('Failed to fetch dynamically imported module') ||
    msg.includes('Unexpected token') ||
    (event.error && (event.error.name === 'ChunkLoadError' || event.error.message?.includes('chunk')))
  ) {
    console.error('[Global Error Handler] Detected asset load error:', event.error || msg);
    showGlobalReloadPage(event.error ? event.error.stack || event.error.toString() : msg);
  }
});

window.addEventListener('unhandledrejection', (event) => {
  const reason = event.reason || {};
  const msg = reason.message || '';
  const strReason = typeof reason === 'string' ? reason : '';
  
  if (
    msg.includes('chunk') || 
    msg.includes('Loading chunk') || 
    msg.includes('Loading CSS chunk') ||
    msg.includes('dynamically imported module') ||
    msg.includes('Failed to fetch dynamically imported module') ||
    strReason.includes('chunk') ||
    (reason.name && reason.name === 'ChunkLoadError')
  ) {
    console.error('[Global Error Handler] Detected asset loading promise rejection:', reason);
    event.preventDefault();
    showGlobalReloadPage(reason.stack || reason.toString() || 'Unhandled Asset Promise Rejection');
  }
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)

// Register Service Worker for PWA support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => console.log('Service Worker registered successfully:', reg.scope))
      .catch((err) => console.log('Service Worker registration failed:', err));
  });
}

// Prevent zoom on double tap and multi-touch pinch gestures
document.addEventListener('touchstart', (e) => {
  if (e.touches.length > 1) {
    e.preventDefault();
  }
}, { passive: false });

let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
  const now = new Date().getTime();
  if (now - lastTouchEnd <= 300) {
    e.preventDefault();
  }
  lastTouchEnd = now;
}, false);


