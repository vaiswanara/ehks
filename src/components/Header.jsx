import React from 'react';

export default function Header({
  toggleSidebar,
  openSearch,
  showBookmarks,
  setShowBookmarks,
  openSettings,
  fontSizeLevel,
  increaseFontSize,
  decreaseFontSize,
  viewMode,
  setViewMode,
  t,
  showHome,
  setShowHome,
  showHKS,
  setShowHKS,
  isInstalled,
  updateAvailable,
  onInstallClick,
  handleRefresh
}) {
  return (
    <header className={`app-header ${showHome ? 'on-home-page' : ''}`}>
      {/* Left side: Hamburger menu & Title (uniform across all pages) */}
      <div className="header-left">
        <button 
          className="menu-toggle-btn" 
          onClick={toggleSidebar}
          aria-label="Toggle Sidebar"
        >
          ☰
        </button>
        <span 
          style={{ 
            fontWeight: 700, 
            fontSize: '1.25rem', 
            color: 'var(--accent)', 
            cursor: 'pointer', 
            fontFamily: 'var(--font-en)', 
            letterSpacing: '1px' 
          }} 
          onClick={() => { setShowHome(true); setShowBookmarks(false); setShowHKS(false); }}
        >
          {import.meta.env.VITE_APP_SHORT_TITLE_PREFIX !== '' && (
            <span style={{ textTransform: 'lowercase', fontStyle: 'italic', fontWeight: 600 }}>
              {import.meta.env.VITE_APP_SHORT_TITLE_PREFIX !== undefined ? import.meta.env.VITE_APP_SHORT_TITLE_PREFIX : 'e'}
            </span>
          )}
          {import.meta.env.VITE_APP_SHORT_TITLE_PREFIX !== '' ? `-${import.meta.env.VITE_APP_SHORT_TITLE || 'HKS'}` : (import.meta.env.VITE_APP_SHORT_TITLE || 'HKS')}
        </span>
      </div>

      {/* Font Size & View Mode Adjusters - Visible only on content / bookmarks pages */}
      {!showHome && !showHKS && (
        <div className="header-font-controls">
          {/* View Mode Switcher */}
          <button 
            className={`btn-font-size ${viewMode === 'scroll' ? 'active' : ''}`} 
            onClick={() => setViewMode('scroll')}
            title="Scroll View"
            style={{ fontSize: '0.95rem' }}
          >
            📜
          </button>
          <button 
            className={`btn-font-size ${viewMode === 'focus' ? 'active' : ''}`} 
            onClick={() => setViewMode('focus')}
            title="Focus Mode"
            style={{ fontSize: '0.95rem', marginRight: '0.5rem' }}
          >
            📖
          </button>

          {/* Font Size Adjusters */}
          <button 
            className="btn-font-size" 
            onClick={decreaseFontSize}
            disabled={fontSizeLevel <= 1}
            title="Decrease Text Size"
          >
            A⁻
          </button>
          <button 
            className="btn-font-size" 
            onClick={increaseFontSize}
            disabled={fontSizeLevel >= 5}
            title="Increase Text Size"
          >
            A⁺
          </button>
        </div>
      )}
      
      {/* Right side: Actions, showing Install/Refresh only on Home page */}
      <div className="header-right">
        {showHome && (
          <>
            {!isInstalled && (
              <button 
                className="btn-header-flat" 
                onClick={onInstallClick}
                title={t.install}
              >
                <span>📥</span>
                <span className="flat-btn-label">{t.install}</span>
              </button>
            )}
            <button 
              className="btn-header-flat" 
              onClick={handleRefresh}
              title={t.refresh}
            >
              <span className={updateAvailable ? 'animate-sync' : ''} style={{ display: 'inline-block' }}>🔄</span>
              <span className="flat-btn-label">{t.refresh}</span>
            </button>
          </>
        )}

        {/* Home button (visible on desktop view, hidden on mobile via CSS) */}
        <button 
          className={`btn-control header-home-btn ${showHome ? 'active' : ''}`} 
          onClick={() => { setShowHome(true); setShowBookmarks(false); setShowHKS(false); }}
          title={t.home || 'Home'}
        >
          🏠 <span className="header-action-label">{t.home || 'Home'}</span>
        </button>

        {/* Settings button */}
        <button 
          className="btn-control" 
          onClick={openSettings}
          title={t.settings}
        >
          ⚙️ <span className="header-action-label">{t.settings}</span>
        </button>
        
        {/* Bookmarks button */}
        <button 
          className={`btn-control ${showBookmarks ? 'active' : ''}`} 
          onClick={() => setShowBookmarks(!showBookmarks)}
          title={t.bookmarks}
        >
          ❤️ <span className="header-action-label">{t.bookmarks}</span>
        </button>
        
        {/* Search button */}
        <button 
          className="btn-control" 
          onClick={openSearch}
          title={t.search}
        >
          🔍 <span className="header-action-label">{t.search}</span>
        </button>
      </div>
    </header>
  );
}
