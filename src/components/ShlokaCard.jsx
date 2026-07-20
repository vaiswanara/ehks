import React from 'react';
import { isTitleHeaderLine } from '../utils/headerHelper';

export default function ShlokaCard({
  shloka,
  isBookmarked,
  onBookmarkToggle,
  onCopy,
  onShare,
  language,
  t,
  onPlay,
  isActive,
  isAudioPlaying
}) {
  const isCurrentlyPlaying = isActive && isAudioPlaying;

  return (
    <div className={`shloka-card lang-${language} ${isActive ? 'active-highlight' : ''}`}>
      <div className="shloka-card-header">
        <span className="shloka-number-badge">
          {t?.shloka || 'Padhya'} {shloka.id}
        </span>
        <div className="shloka-actions">
          {/* Play/Pause Button */}
          {onPlay && (
            <button 
              className={`shloka-action-btn ${isCurrentlyPlaying ? 'playing' : ''}`} 
              onClick={() => onPlay(shloka.id)}
              title={isCurrentlyPlaying ? "Pause Playback" : "Play Verse"}
              style={{
                color: isCurrentlyPlaying ? 'var(--gold)' : 'inherit',
                transform: isCurrentlyPlaying ? 'scale(1.15)' : 'none'
              }}
            >
              {isCurrentlyPlaying ? '⏸️' : '▶️'}
            </button>
          )}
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
      
      <div 
        className={`shloka-lines ${onPlay ? 'clickable-audio-shloka' : ''}`}
        onClick={onPlay ? () => onPlay(shloka.id) : undefined}
      >
        {shloka.lines.map((line, idx) => {
          const isHeader = isTitleHeaderLine(line);
          return (
            <div key={idx} className={`shloka-line ${isHeader ? 'shloka-section-header' : ''}`}>
              {line}
            </div>
          );
        })}
      </div>
    </div>
  );
}
