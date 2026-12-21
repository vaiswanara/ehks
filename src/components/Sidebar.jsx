import React from 'react';

export default function Sidebar({
  sandhis,
  selectedSandhiId,
  setSelectedSandhiId,
  isOpen,
  toggleSidebar,
  setShowBookmarks,
  language,
  t
}) {
  const handleSandhiClick = (id) => {
    setSelectedSandhiId(id);
    setShowBookmarks(false); // Close bookmarks view when user navigates to a Sandhi
    if (window.innerWidth <= 900) {
      toggleSidebar(); // Close sidebar on mobile
    }
  };

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      {/* Sidebar Header with Localized Title */}
      <div className="sidebar-header">
        <img
          src="./icons/icon.svg"
          alt={`${import.meta.env.VITE_APP_SHORT_TITLE || 'HKS'} Logo`}
          className="logo-icon"
          width="46"
          height="46"
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = './icons/icon-192.png'; }}
        />
        <div className="app-title-container">
          <h1 style={{ fontFamily: language === 'en' ? 'var(--font-en)' : 'var(--font-kn)' }}>
            {t.appTitle || 'ಹರಿಕಥಾಮೃತಸಾರ'}
          </h1>
          <span className="app-subtitle">a Digital Companion</span>
        </div>
      </div>
      
      {/* Scrollable Sandhi list */}
      <div className="sidebar-scroll">
        <h2 className="sandhi-list-title">
          {t.sandhisList || 'ಸಂಧಿಗಳು'}
        </h2>
        {sandhis.map((sandhi) => {
          const mainTitle = sandhi.titles[language] || sandhi.titles.kn;

          return (
            <button
              key={sandhi.id}
              className={`sandhi-item ${selectedSandhiId === sandhi.id ? 'active' : ''}`}
              onClick={() => handleSandhiClick(sandhi.id)}
            >
              {sandhi.id}. {mainTitle}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
