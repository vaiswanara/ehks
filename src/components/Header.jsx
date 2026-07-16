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
  t
}) {
  return (
    <header className="app-header">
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
          onClick={() => setShowBookmarks(false)}
        >
          <span style={{ textTransform: 'lowercase', fontStyle: 'italic', fontWeight: 600 }}>e</span>-HKS
        </span>
      </div>

      {/* Font Size & View Mode Adjusters - Always Visible */}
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
      
      <div className="header-right">
        {/* Search button */}
        <button 
          className="btn-control" 
          onClick={openSearch}
          title={t.search}
        >
          🔍 <span>{t.search}</span>
        </button>
        
        {/* Bookmarks button */}
        <button 
          className={`btn-control ${showBookmarks ? 'active' : ''}`} 
          onClick={() => setShowBookmarks(!showBookmarks)}
          title={t.bookmarks}
        >
          ❤️ <span>{t.bookmarks}</span>
        </button>
        
        {/* Settings button */}
        <button 
          className="btn-control" 
          onClick={openSettings}
          title={t.settings}
        >
          ⚙️ <span>{t.settings}</span>
        </button>
      </div>
    </header>
  );
}
