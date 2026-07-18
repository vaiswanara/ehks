import React, { useState, useEffect, useRef } from 'react';

// Translations for Search Modal UI
const t = {
  kn: {
    title: 'ಶ್ಲೋಕಗಳನ್ನು ಹುಡುಕಿ',
    scopeLabel: 'ಹುಡುಕುವ ವ್ಯಾಪ್ತಿ:',
    allSandhis: 'ಎಲ್ಲಾ ಸಂಧಿಗಳು',
    placeholder: 'ಹುಡುಕಲು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...',
    tipsTitle: 'ಹುಡುಕುವ ಸಲಹೆಗಳು:',
    tip1: 'ಯಾವುದೇ ಪದವನ್ನು ಟೈಪ್ ಮಾಡಿ (ಉದಾ: ಮಂಗಳವ)',
    tip2: 'ಸಂಧಿಯ ಹೆಸರನ್ನು ಟೈಪ್ ಮಾಡಿ (ಉದಾ: ಕರುಣಾ)',
    tip3: 'ನೇರವಾಗಿ ಪದ್ಯಕ್ಕೆ ಹೋಗಲು \'ಸಂಧಿ.ಪದ್ಯ\' ನಮೂದಿಸಿ (ಉದಾ: 1.5)',
    directMatch: 'ನೇರ ಲಿಂಕ್:',
    goToShloka: 'ಸಂಧಿ {s}, ಪದ್ಯ {sh} ಕ್ಕ್ಕೆ ನೇರವಾಗಿ ಹೋಗಿ &rarr;',
    sandhiMatch: 'ಸಂಧಿ ಹೊಂದಾಣಿಕೆ:',
    goToSandhi: 'ನೇರವಾಗಿ {title} ಕ್ಕ್ಕೆ ಹೋಗಿ &rarr;',
    noResults: 'ಯಾವುದೇ ಫಲಿತಾಂಶಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
    shlokaLabel: 'ಪದ್ಯ'
  },
  te: {
    title: 'పద్యాలను వెతకండి',
    scopeLabel: 'వెతికే పరిధి:',
    allSandhis: 'అన్ని సంధులు',
    placeholder: 'వెతకడానికి ఇక్కడ టైప్ చేయండి...',
    tipsTitle: 'శోధన చిట్కాలు:',
    tip1: 'ఏదైనా పదం టైప్ చేయండి (ఉదా: మంగళవ)',
    tip2: 'సంధి పేరు టైప్ చేయండి (ఉదా: కరుణా)',
    tip3: 'నేరుగా పద్యానికి వెళ్ళడానికి \'సంధి.పద్యం\' టైప్ చేయండి (ఉదా: 1.5)',
    directMatch: 'నేరుగా పద్యానికి వెళ్ళండి:',
    goToShloka: 'సంధి {s}, పద్యం {sh} కి నేరుగా వెళ్ళండి &rarr;',
    sandhiMatch: 'సంధి మ్యాచ్ అయింది:',
    goToSandhi: 'నేరుగా {title} కి వెళ్ళండి &rarr;',
    noResults: 'ఫలితాలు ఏవీ కనుగొనబడలేదు',
    shlokaLabel: 'పద్యం'
  },
  de: {
    title: 'श्लोकों को खोजें',
    scopeLabel: 'खोज का दायरा:',
    allSandhis: 'सभी संधियाँ',
    placeholder: 'खोजने के लिए यहाँ टाइप करें...',
    tipsTitle: 'खोजने के सुझाव:',
    tip1: 'कोई भी शब्द टाइप करें (जैसे: मंगळव)',
    tip2: 'संधि का नाम टाइप करें (जैसे: करुणा)',
    tip3: 'सीधे श्लोक पर जाने के लिए \'संधि.श्लोक\' दर्ज करें (जैसे: 1.5)',
    directMatch: 'सीधा लिंक:',
    goToShloka: 'संधि {s}, श्लोक {sh} पर सीधे जाएं &rarr;',
    sandhiMatch: 'संधि मिलान:',
    goToSandhi: 'सीधे {title} पर जाएं &rarr;',
    noResults: 'कोई परिणाम नहीं मिला',
    shlokaLabel: 'श्लोक'
  },
  en: {
    title: 'Search Padhyas',
    scopeLabel: 'Search Scope:',
    allSandhis: 'All Sandhis',
    placeholder: 'Type to search padhyas...',
    tipsTitle: 'Search Tips:',
    tip1: 'Type any word to search content (e.g. mangalava)',
    tip2: 'Type a Sandhi name to jump there (e.g. Karuna)',
    tip3: 'Type \'Sandhi.Padhya\' to go directly (e.g. 1.5)',
    directMatch: 'Direct Shortcut:',
    goToShloka: 'Go directly to Sandhi {s}, Padhya {sh} &rarr;',
    sandhiMatch: 'Sandhi Match:',
    goToSandhi: 'Go directly to {title} &rarr;',
    noResults: 'No results found',
    shlokaLabel: 'Padhya'
  },
  ta: {
    title: 'பாடல்களைத் தேடுங்கள்',
    scopeLabel: 'தேடல் வரம்பு:',
    allSandhis: 'அனைத்து சந்திகள்',
    placeholder: 'பாடல்களைத் தேட தட்டச்சு செய்யவும்...',
    tipsTitle: 'தேடல் குறிப்புகள்:',
    tip1: 'உள்ளடக்கத்தைத் தேட ஏதேனும் ஒரு சொல்லைத் தட்டச்சு செய்யவும் (உதா: மங்களவ)',
    tip2: 'சந்தியின் பெயரைத் தட்டச்சு செய்து அங்கு செல்லவும் (உதா: கருணா)',
    tip3: 'நேரடியாகச் செல்ல \'சந்தி.பாடல்\' எனத் தட்டச்சு செய்யவும் (உதா: 1.5)',
    directMatch: 'நேரடி குறுக்குவழி:',
    goToShloka: 'சந்தி {s}, பாடல் {sh} க்கு நேரடியாகச் செல்லவும் &rarr;',
    sandhiMatch: 'சந்தி பொருத்தம்:',
    goToSandhi: 'நேரடியாக {title} க்குச் செல்லவும் &rarr;',
    noResults: 'முடிவுகள் எதுவும் கிடைக்கவில்லை',
    shlokaLabel: 'பாடல்'
  },
  tu: {
    title: 'ಪದ್ಯಲೆನ್ ನಾಡುಲೆ',
    scopeLabel: 'ನಾಡುನ ವ್ಯಾಪ್ತಿ:',
    allSandhis: 'ಮಾತಾ ಸಂಧಿಲು',
    placeholder: 'ನಾಡಿಯೆರೆ ಮೂಲು ಬರೆಯಿರಿ...',
    tipsTitle: 'ನಾಡುನ ಸಲಹೆಲು:',
    tip1: 'ಓವ್ವೇ ಪದನು ಬರೆದು ನಾಡುಲೆ (ಉದಾ: ಮಂಗಳವ)',
    tip2: 'ಸಂಧಿದ ಪುದರ್ ಬರೆದು ಜಂಪ್ ಮಲ್ಪುಲೆ (ಉದಾ: ಕರುಣಾ)',
    tip3: 'ನೇರ ಪದ್ಯಗ್ ಪೋಯೆರೆ \'ಸಂಧಿ.ಪದ್ಯ\' ಬರೆಯಿರಿ (ಉದಾ: 1.5)',
    directMatch: 'ನೇರ ಲಿಂಕ್:',
    goToShloka: 'ಸಂಧಿ {s}, ಪದ್ಯ {sh} ಗ್ ನೇರ ಪೋಲೆ &rarr;',
    sandhiMatch: 'ಸಂಧಿ ಮ್ಯಾಚ್ ಆಂಡ್:',
    goToSandhi: 'ನೇರ {title} ಗ್ ಪೋಲೆ &rarr;',
    noResults: 'ಓವ್ವೇ ಫಲಿತಾಂಶ ತಿಕಿಜಿ',
    shlokaLabel: 'ಪದ್ಯ'
  },
  hi: {
    title: 'श्लोकों को खोजें',
    scopeLabel: 'खोज का दायरा:',
    allSandhis: 'सभी संधियाँ',
    placeholder: 'श्लोकों को खोजने के लिए यहाँ टाइप करें...',
    tipsTitle: 'खोजने के सुझाव:',
    tip1: 'कोई भी शब्द टाइप करें (जैसे: मंगळव)',
    tip2: 'संधि का नाम टाइप करें (जैसे: करुणा)',
    tip3: 'सीधे श्लोक पर जाने के लिए \'संधि.श्लोक\' दर्ज करें (जैसे: 1.5)',
    directMatch: 'सीधा लिंक:',
    goToShloka: 'संधि {s}, श्लोक {sh} पर सीधे जाएं &rarr;',
    sandhiMatch: 'संधि मिलान:',
    goToSandhi: 'सीधे {title} पर जाएं &rarr;',
    noResults: 'कोई परिणाम नहीं मिला',
    shlokaLabel: 'श्लोक'
  }
};

export default function SearchModal({
  isOpen,
  onClose,
  allShlokasIndexed,
  sandhis,
  onResultClick,
  language
}) {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState(0); // 0 = All Sandhis, or specific Sandhi ID
  const [shlokaResults, setShlokaResults] = useState([]);
  const [directSandhiMatches, setDirectSandhiMatches] = useState([]);
  const [shortcutMatch, setShortcutMatch] = useState(null); // { sandhiId, shlokaId }
  
  const inputRef = useRef(null);
  const langText = t[language] || t['en'];

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setScope(0);
      setShlokaResults([]);
      setDirectSandhiMatches([]);
      setShortcutMatch(null);
      setTimeout(() => {
        if (inputRef.current) inputRef.current.focus();
      }, 100);
    }
  }, [isOpen]);

  useEffect(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      setShlokaResults([]);
      setDirectSandhiMatches([]);
      setShortcutMatch(null);
      return;
    }

    // 1. Check for Direct Go-To Shortcut (e.g. 1.5 or 1:5 or 1 5)
    const shortcutRegex = /^(\d+)[.:\s-](\d+)$/;
    const shortcutMatchObj = trimmed.match(shortcutRegex);
    
    if (shortcutMatchObj) {
      const sId = parseInt(shortcutMatchObj[1], 10);
      const shId = parseInt(shortcutMatchObj[2], 10);
      
      // Validate if this Sandhi and Shloka exist in our indexed data
      const exists = allShlokasIndexed.some(s => s.sandhiId === sId && s.shlokaId === shId);
      if (exists) {
        setShortcutMatch({ sandhiId: sId, shlokaId: shId });
      } else {
        setShortcutMatch(null);
      }
    } else {
      setShortcutMatch(null);
    }

    // 2. Filter Sandhi Titles for direct matches
    const matchingSandhis = sandhis.filter(s => {
      const title = (s.titles[language] || s.titles['kn'] || '').toLowerCase();
      const engTitle = (s.titles['en'] || '').toLowerCase();
      return title.includes(trimmed) || engTitle.includes(trimmed);
    });
    setDirectSandhiMatches(matchingSandhis);

    // 3. Search in Shloka Contents
    let filteredShlokas = allShlokasIndexed.filter(shloka => {
      // Match text in lines
      const lineMatch = shloka.lines.some(line => 
        line.toLowerCase().includes(trimmed)
      );
      // Match text in Sandhi Title
      const titleMatch = shloka.sandhiTitle.toLowerCase().includes(trimmed);
      
      return lineMatch || titleMatch;
    });

    // Apply Scope Filter if selected
    if (scope !== 0) {
      filteredShlokas = filteredShlokas.filter(shloka => shloka.sandhiId === scope);
    }

    setShlokaResults(filteredShlokas);
  }, [query, scope, allShlokasIndexed, sandhis, language]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay search-modal-overlay" onClick={onClose}>
      <div className="modal-content search-modal-content" onClick={(e) => e.stopPropagation()}>
        
        {/* Modal Header */}
        <div className="modal-header">
          <h3>{langText.title}</h3>
          <button className="btn-close" onClick={onClose}>&times;</button>
        </div>
        
        {/* Search Controls (Input & Scope Selector) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
          {/* Input field */}
          <div className="search-input-wrapper" style={{ marginBottom: 0 }}>
            <input
              ref={inputRef}
              type="text"
              className="search-input"
              placeholder={langText.placeholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          
          {/* Scope Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              {langText.scopeLabel}
            </label>
            <select 
              value={scope}
              onChange={(e) => setScope(parseInt(e.target.value, 10))}
              style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '6px',
                padding: '0.4rem 0.5rem',
                color: 'var(--text-primary)',
                fontSize: '0.8rem',
                outline: 'none',
                width: '100%',
                maxWidth: '100%',
                boxSizing: 'border-box'
              }}
            >
              <option value={0}>{langText.allSandhis}</option>
              {sandhis.map(s => (
                <option key={s.id} value={s.id}>
                  {s.id}. {s.titles[language] || s.titles['kn']}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Results Container */}
        <div className={`search-results-list lang-${language}`} style={{ flex: 1, overflowY: 'auto' }}>
          
          {/* Shortcut Match Panel */}
          {shortcutMatch && (
            <div 
              className="search-result-item" 
              style={{ borderColor: 'var(--gold)', backgroundColor: 'var(--gold-glow)' }}
              onClick={() => onResultClick(shortcutMatch.sandhiId, shortcutMatch.shlokaId)}
            >
              <div className="search-result-meta">{langText.directMatch}</div>
              <div 
                className="search-result-text" 
                style={{ fontWeight: 700, color: 'var(--accent)', fontSize: '1.05rem' }}
                dangerouslySetInnerHTML={{
                  __html: langText.goToShloka
                    .replace('{s}', shortcutMatch.sandhiId)
                    .replace('{sh}', shortcutMatch.shlokaId)
                }}
              />
            </div>
          )}

          {/* Direct Sandhi Matches */}
          {directSandhiMatches.length > 0 && query.trim() !== '' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.75rem' }}>
              {directSandhiMatches.map(s => (
                <div 
                  key={`sandhi-match-${s.id}`}
                  className="search-result-item"
                  style={{ borderLeft: '4px solid var(--gold)' }}
                  onClick={() => onResultClick(s.id, 1)}
                >
                  <div className="search-result-meta">{langText.sandhiMatch}</div>
                  <div 
                    className="search-result-text" 
                    style={{ fontWeight: 600, color: 'var(--text-primary)' }}
                    dangerouslySetInnerHTML={{
                      __html: langText.goToSandhi.replace('{title}', `${s.id}. ${s.titles[language] || s.titles['kn']}`)
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Shloka Matches */}
          {shlokaResults.length > 0 ? (
            shlokaResults.map((result, idx) => (
              <div 
                key={`shloka-result-${result.sandhiId}-${result.shlokaId}-${idx}`}
                className="search-result-item"
                onClick={() => onResultClick(result.sandhiId, result.shlokaId)}
              >
                <div className="search-result-meta">
                  {result.sandhiTitle} — {langText.shlokaLabel} {result.shlokaId}
                </div>
                <div className="search-result-text">
                  {result.lines.map((line, lIdx) => (
                    <div key={lIdx}>{line}</div>
                  ))}
                </div>
              </div>
            ))
          ) : query.trim() !== '' && !shortcutMatch && directSandhiMatches.length === 0 ? (
            <div className="no-results">
              {langText.noResults}
            </div>
          ) : null}

          {/* Help Tips - Displayed when search is empty */}
          {query.trim() === '' && (
            <div 
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: '8px',
                padding: '1rem',
                border: '1px dashed var(--border-color)',
                marginTop: '1rem'
              }}
            >
              <h4 style={{ fontSize: '0.85rem', color: 'var(--gold)', marginBottom: '0.5rem' }}>
                {langText.tipsTitle}
              </h4>
              <ul style={{ listStyle: 'none', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <li>{langText.tip1}</li>
                <li>{langText.tip2}</li>
                <li>{langText.tip3}</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
