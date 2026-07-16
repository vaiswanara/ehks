import React from 'react';
import ShlokaCard from './ShlokaCard';

export default function BookmarksView({
  bookmarks,
  onBookmarkToggle,
  onCopy,
  onShare,
  onNavigateToShloka,
  language,
  t
}) {
  return (
    <div className="bookmarks-view-container">
      <div className="sandhi-header-block">
        <span className="sandhi-num-badge">
          {t?.bookmarksTitle || 'Bookmarks'}
        </span>
        <h2 className="sandhi-main-title">
          {t?.bookmarksTitle || 'Bookmarks'}
        </h2>
        <p className="sandhi-sub-title">
          {t?.bookmarksSub || 'Access your favorite padhyas here.'}
        </p>
      </div>

      {bookmarks.length > 0 ? (
        <div className="shlokas-list">
          {bookmarks.map((bookmark) => (
            <div key={`${bookmark.sandhiId}-${bookmark.shlokaId}`} className="bookmark-item-wrapper">
              <div 
                className="bookmark-sandhi-link"
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--gold)',
                  fontWeight: 700,
                  marginBottom: '0.5rem',
                  cursor: 'pointer',
                  display: 'inline-block'
                }}
                onClick={() => onNavigateToShloka(bookmark.sandhiId, bookmark.shlokaId)}
                title="Go to Sandhi"
              >
                📖 {bookmark.sandhiTitle} &rarr;
              </div>
              <ShlokaCard
                shloka={{ id: bookmark.shlokaId, lines: bookmark.lines }}
                isBookmarked={true}
                onBookmarkToggle={() => onBookmarkToggle(bookmark)}
                onCopy={onCopy}
                onShare={onShare}
                language={language}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="coming-soon-container" style={{ borderStyle: 'solid' }}>
          <div className="coming-soon-icon">🤍</div>
          <div className="coming-soon-title">
            {t?.noBookmarksTitle || 'No Bookmarks Yet'}
          </div>
          <div className="coming-soon-desc">
            {t?.noBookmarksDesc || 'Tap the heart (❤️) icon on any padhya to save it here for quick access.'}
          </div>
        </div>
      )}
    </div>
  );
}
