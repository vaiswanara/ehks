import React, { useState } from 'react';

const privacyData = {
  te: {
    modalTitle: 'గోప్యత & కాపీరైట్ విధానం',
    subTitle: 'ఆడియో కంటెంట్ & యూట్యూబ్ ఛానెల్ అట్రిబ్యూషన్',
    channelsTitle: 'ఆడియో గాన రికార్డింగ్‌లు అందించిన యూట్యూబ్ ఛానెల్‌లు',
    points: [
      {
        icon: '🚫',
        title: 'ఎలాంటి డౌన్‌లోడ్‌లు లేదా లోకల్ సేవింగ్స్ ఉండవు',
        desc: 'ఈ యాప్ ద్వారా ఎలాంటి ఆడియో లేదా వీడియో ఫైళ్లను డౌన్‌లోడ్ చేయడం కానీ, లోకల్ డివైజ్‌లలో లేదా సర్వర్‌లలో సేవ్ చేయడం కానీ జరగదు.'
      },
      {
        icon: '▶️',
        title: 'అఫీషియల్ యూట్యూబ్ ప్లేయర్ మాత్రమే',
        desc: 'ఆడియో గానం కేవలం యూట్యూబ్ యొక్క పబ్లిక్ వీడియో URLల ద్వారా మరియు అధికారిక ఎంబెడెడ్ ప్లేయర్ ద్వారా మాత్రమే ప్లే అవుతుంది.'
      },
      {
        icon: '📈',
        title: 'వ్యూస్ & విజిటర్స్ అన్నీ ఛానెల్ యజమానులకే',
        desc: 'విజిటర్స్ ఈ యాప్ ద్వారా ఆడియో విన్నప్పుడు, ఆ వ్యూస్, వాచ్ టైమ్ మరియు విజిటర్ల లెక్కింపు అన్నీ 100% నేరుగా సదరు యూట్యూబ్ ఛానెల్‌లకే లెక్కింపబడతాయి.'
      },
      {
        icon: '🪔',
        title: 'స్వతంత్ర ఉచిత సేవా దృక్పథం (Solo Developer Initiative)',
        desc: 'ఈ యాప్ దాస సౌరభ తరగతుల విద్యార్థులు మరియు హరికథామృతసార భక్తుల అధ్యయనం, శ్రవణ అనుకూలత కోసం నా వ్యక్తిగత కృషి ద్వారా రూపొందించబడిన ఉచిత, నాన్-కమర్షియల్ డిజిటల్ తోడ్పాటు యాప్.'
      },
      {
        icon: '📜',
        title: 'కాపీరైట్ గౌరవం & సూచనలు',
        desc: 'నేను కాపీరైట్ చట్టాలు మరియు యూట్యూబ్ నిబంధనలను పూర్తిగా గౌరవిస్తాను. ఛానెల్ యజమానులు లేదా హక్కుదారులు ఏవైనా సలహాలు, మార్పులు లేదా అభ్యర్థనలు ఇవ్వదలుచుకుంటే గౌరవంతో స్వీకరిస్తాను.'
      }
    ],
    visitChannel: 'యూట్యూబ్ ఛానెల్‌ని సందర్శించండి',
    closeBtn: 'మూసివేయి'
  },
  en: {
    modalTitle: 'Privacy & Audio Disclaimer',
    subTitle: 'Audio Content Usage & YouTube Attribution Policy',
    channelsTitle: 'Acknowledged YouTube Channels for Vocal Recitations',
    points: [
      {
        icon: '🚫',
        title: 'No Audio/Video Downloads or Re-hosting',
        desc: 'This app strictly does NOT download, convert, store, or re-host any video or audio files on local devices or remote servers.'
      },
      {
        icon: '▶️',
        title: 'Official YouTube Embedded Playback',
        desc: 'Audio recitations are played solely using public YouTube video URLs through YouTube standard embedded player architecture.'
      },
      {
        icon: '📈',
        title: '100% Direct Views & Traffic to Original Creators',
        desc: 'All visitor interactions, view counts, and listen durations generated through this app contribute 100% directly to the original creator channels.'
      },
      {
        icon: '🪔',
        title: 'Solo Developer & Non-Commercial Initiative',
        desc: 'This application is a free, non-commercial digital companion created independently by a solo developer to assist students of Daasa Sourabha classes and all devotees in reading and listening to Harikathamrutasara.'
      },
      {
        icon: '📜',
        title: 'Copyright Compliance & Respectful Feedback',
        desc: 'I strictly adhere to copyright regulations and YouTube API Terms of Service. If channel creators or copyright owners wish to offer any suggestions, updates, or requests, I will receive them with utmost respect.'
      }
    ],
    visitChannel: 'Visit YouTube Channel',
    closeBtn: 'Close'
  },
  kn: {
    modalTitle: 'ಗೌಪ್ಯತೆ ಮತ್ತು ಹಕ್ಕುಸ್ವಾಮ್ಯ ನೀತಿ',
    subTitle: 'ಆಡಿಯೋ ವಿಷಯ ಮತ್ತು ಯೂಟ್ಯೂಬ್ ಚಾನೆಲ್ ಕ್ರೆಡಿಟ್‌ಗಳು',
    channelsTitle: 'ಆಡಿಯೋ ಗಾಯನ ನೀಡಿರುವ ಯೂಟ್ಯೂಬ್ ಚಾನೆಲ್‌ಗಳು',
    points: [
      {
        icon: '🚫',
        title: 'ಯಾವುದೇ ಡೌನ್‌ಲೋಡ್ ಅಥವಾ ಲೋಕಲ್ ಸಂಗ್ರಹಣೆ ಇಲ್ಲ',
        desc: 'ಈ ಅಪ್ಲಿಕೇಶನ್ ಮೂಲಕ ಯಾವುದೇ ಆಡಿಯೋ ಅಥವಾ ವೀಡಿಯೊ ಫೈಲ್‌ಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಲಾಗುವುದಿಲ್ಲ ಅಥವಾ ಸರ್ವರ್‌ಗಳಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ.'
      },
      {
        icon: '▶️',
        title: 'ಅಧಿಕೃತ ಯೂಟ್ಯೂಬ್ ಎಂಬೆಡೆಡ್ ಪ್ಲೇಯರ್',
        desc: 'ಆಡಿಯೋ ಗಾಯನವು ಕೇವಲ ಯೂಟ್ಯೂಬ್‌ನ ಸಾರ್ವಜನಿಕ ಯುಆರ್‌ಎಲ್‌ಗಳ (Public URLs) ಮೂಲಕ ಮಾತ್ರ ಪ್ಲೇ ಆಗುತ್ತದೆ.'
      },
      {
        icon: '📈',
        title: '100% ವೀಕ್ಷಣೆಗಳು ನೇರವಾಗಿ ಚಾನೆಲ್ ಮಾಲೀಕರಿಗೆ',
        desc: 'ಸಂದರ್ಶಕರು ಈ ಅಪ್ಲಿಕೇಶನ್ ಮೂಲಕ ಆಲಿಸಿದಾಗ, ಆ ವೀಕ್ಷಣೆಗಳು (Views) ಮತ್ತು ಸಮಯ ಸಂಪೂರ್ಣವಾಗಿ ಅವರ ಯೂಟ್ಯೂಬ್ ಚಾನೆಲ್‌ಗಳಿಗೇ ತಲುಪುತ್ತವೆ.'
      },
      {
        icon: '🪔',
        title: 'ಸ್ವತಂತ್ರ ಉಚಿತ ಸೇವಾ ಪ್ರಯತ್ನ (Solo Developer Initiative)',
        desc: 'ಈ ಅಪ್ಲಿಕೇಶನ್ ದಾಸ ಸೌರಭ ತರಗತಿಯ ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಹರಿಕಥಾಮೃತಸಾರ ಭಕ್ತರ ಅಧ್ಯಯನ ಮತ್ತು ಶ್ರವಣದ ಅನುಕೂಲಕ್ಕಾಗಿ ವೈಯಕ್ತಿಕವಾಗಿ ಸೃಷ್ಟಿಸಲಾದ ಉಚಿತ, ನೊನ್-ಕಮರ್ಷಿಯಲ್ ಸೇವೆಯಾಗಿದೆ.'
      },
      {
        icon: '📜',
        title: 'ಹಕ್ಕುಸ್ವಾಮ್ಯ ಗೌರವ ಮತ್ತು ಸಲಹೆಗಳ ಸ್ವೀಕಾರ',
        desc: 'ನಾನು ಹಕ್ಕುಸ್ವಾಮ್ಯ ನಿಯಮಗಳು ಮತ್ತು ಯೂಟ್ಯೂಬ್ ನಿಯಮಗಳನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ಗೌರವಿಸುತ್ತೇನೆ. ಚಾನೆಲ್ ಮಾಲೀಕರು ಅಥವಾ ಹಕ್ಕುಸ್ವಾಮ್ಯ ಹೊಂದಿರುವವರು ಯಾವುದೇ ಸಲಹೆಗಳು, ಬದಲಾವಣೆಗಳು ಅಥವಾ ವಿನಂತಿಗಳನ್ನು ನೀಡಲು ಬಯಸಿದರೆ, ನಾನು ಅವುಗಳನ್ನು ಅತ್ಯಂತ ಗೌರವದಿಂದ ಸ್ವೀಕರಿಸುತ್ತೇನೆ.'
      }
    ],
    visitChannel: 'ಯೂಟ್ಯೂಬ್ ಚಾನೆಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ',
    closeBtn: 'ಮುಚ್ಚಿ'
  }
};

const channels = [
  {
    name: '@dha3aithal964',
    url: 'https://www.youtube.com/@dha3aithal964',
    description: 'Harikathamrutasara Audio Vocal Recitations'
  }
];

export default function PrivacyModal({ isOpen, onClose, language = 'te' }) {
  const [activeLang, setActiveLang] = useState(language === 'kn' ? 'kn' : language === 'en' ? 'en' : 'te');

  if (!isOpen) return null;

  const content = privacyData[activeLang] || privacyData['te'];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content privacy-modal-content" 
        onClick={(e) => e.stopPropagation()} 
        style={{ maxWidth: '560px', width: '92%', maxHeight: '88vh', overflowY: 'auto' }}
      >
        {/* Modal Header */}
        <div className="modal-header" style={{ alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--accent)' }}>
              🛡️ {content.modalTitle}
            </h3>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', opacity: 0.85 }}>
              {content.subTitle}
            </span>
          </div>
          <button className="btn-close" onClick={onClose} aria-label="Close modal">&times;</button>
        </div>

        {/* Language Tabs Selector */}
        <div style={{ display: 'flex', gap: '0.4rem', padding: '0.5rem 0 0.8rem 0', borderBottom: '1px solid var(--border-color)' }}>
          <button 
            className={`btn-control ${activeLang === 'te' ? 'active' : ''}`}
            onClick={() => setActiveLang('te')}
            style={{ padding: '0.25rem 0.75rem', fontSize: '0.82rem' }}
          >
            తెలుగు
          </button>
          <button 
            className={`btn-control ${activeLang === 'en' ? 'active' : ''}`}
            onClick={() => setActiveLang('en')}
            style={{ padding: '0.25rem 0.75rem', fontSize: '0.82rem' }}
          >
            English
          </button>
          <button 
            className={`btn-control ${activeLang === 'kn' ? 'active' : ''}`}
            onClick={() => setActiveLang('kn')}
            style={{ padding: '0.25rem 0.75rem', fontSize: '0.82rem' }}
          >
            ಕನ್ನಡ
          </button>
        </div>

        {/* Body Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', padding: '1rem 0 0.5rem 0' }}>
          
          {/* YouTube Channel Credits Section */}
          <div style={{ background: 'var(--card-bg, rgba(255, 255, 255, 0.05))', borderRadius: '8px', padding: '0.85rem', border: '1px solid var(--border-color)' }}>
            <h4 style={{ margin: '0 0 0.6rem 0', fontSize: '0.92rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span>🎥</span> {content.channelsTitle}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {channels.map((ch, idx) => (
                <div 
                  key={idx} 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    flexWrap: 'wrap',
                    gap: '0.4rem',
                    padding: '0.45rem 0.6rem', 
                    background: 'var(--bg-secondary, rgba(0, 0, 0, 0.03))', 
                    borderRadius: '6px' 
                  }}
                >
                  <div>
                    <strong style={{ fontSize: '0.88rem', color: 'var(--accent)' }}>{ch.name}</strong>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>{ch.description}</div>
                  </div>
                  <a 
                    href={ch.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-control"
                    style={{ textDecoration: 'none', fontSize: '0.75rem', padding: '0.2rem 0.6rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                  >
                    <span>▶</span> {content.visitChannel}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Key Policy Bullet Points */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {content.points.map((pt, index) => (
              <div key={index} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '1.25rem', lineHeight: '1.2' }}>{pt.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: '0.15rem' }}>
                    {pt.title}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '1.45' }}>
                    {pt.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Modal Footer */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', marginTop: '0.5rem' }}>
          <button className="btn-control" onClick={onClose} style={{ padding: '0.4rem 1.2rem', fontSize: '0.88rem' }}>
            {content.closeBtn}
          </button>
        </div>

      </div>
    </div>
  );
}
