import React from 'react';

export default function ShlokaCard({
  shloka,
  isBookmarked,
  onBookmarkToggle,
  onCopy,
  onShare,
  language
}) {
  return (
    <div className={`shloka-card lang-${language}`}>
      <div className="shloka-card-header">
        <span className="shloka-number-badge">
          {language === 'kn' ? `ಶ್ಲೋಕ ${shloka.id}` : `Shloka ${shloka.id}`}
        </span>
        <div className="shloka-actions">
          {/* Copy Button */}
          <button 
            className="shloka-action-btn" 
            onClick={() => onCopy(shloka)}
            title="Copy Shloka"
          >
            📋
          </button>
          {/* Share Button */}
          <button 
            className="shloka-action-btn" 
            onClick={() => onShare(shloka)}
            title="Share Shloka"
          >
            🔗
          </button>
          {/* Bookmark Button */}
          <button 
            className={`shloka-action-btn ${isBookmarked ? 'bookmarked' : ''}`} 
            onClick={() => onBookmarkToggle(shloka)}
            title="Bookmark"
          >
            {isBookmarked ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
      
      <div className="shloka-lines">
        {shloka.lines.map((line, idx) => (
          <div key={idx} className="shloka-line">
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
