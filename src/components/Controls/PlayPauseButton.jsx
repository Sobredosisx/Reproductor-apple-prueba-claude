import './PlayPauseButton.css';

export function PlayPauseButton({ isPlaying, onClick }) {
  return (
    <button
      className={`play-pause-button ${isPlaying ? 'playing' : ''}`}
      onClick={onClick}
      aria-label={isPlaying ? 'Pause' : 'Play'}
    >
      {isPlaying ? (
        <svg viewBox="0 0 24 24" width="28" height="28">
          <rect x="6" y="4" width="4" height="16" fill="currentColor" rx="1" />
          <rect x="14" y="4" width="4" height="16" fill="currentColor" rx="1" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="28" height="28">
          <path d="M8 5v14l11-7z" fill="currentColor" />
        </svg>
      )}
    </button>
  );
}
