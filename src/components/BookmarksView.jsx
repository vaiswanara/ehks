import React from 'react';
import ShlokaCard from './ShlokaCard';

export default function BookmarksView({
  bookmarks,
  onBookmarkToggle,
  onCopy,
  onShare,
  onNavigateToShloka,
  language
}) {
  return (
    <div className="bookmarks-view-container">
      <div className="sandhi-header-block">
        <span className="sandhi-num-badge">
          Saved Bookmarks
        </span>
        <h2 className="sandhi-main-title">
          Bookmarks
        </h2>
        <p className="sandhi-sub-title">
          Access your favorite shlokas here for quick chanting and revision.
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
            No Bookmarks Yet
          </div>
          <div className="coming-soon-desc">
            Tap the heart (❤️) icon on any shloka to save it here for quick access.
          </div>
        </div>
      )}
    </div>
  );
}
