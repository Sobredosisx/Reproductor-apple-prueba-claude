import { PlayerProvider } from './context/PlayerContext';
import { usePlayer } from './context/PlayerContext';
import './styles/variables.css';
import './styles/animations.css';
import './App.css';

function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function Player() {
  const {
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    currentSong,
    currentSongIndex,
    songs,
    togglePlayPause,
    seek,
    setVolume,
    toggleMute,
    nextSong,
    previousSong,
    selectSong,
  } = usePlayer();

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="player">
      {/* Header */}
      <header className="header">
        <span className="header-title">Music</span>
        <span className="header-count">{songs.length} songs</span>
      </header>

      {/* Now Playing */}
      <section className="now-playing">
        <div className="artwork-container">
          <img
            className={`artwork ${isPlaying ? 'artwork--playing' : ''}`}
            src={currentSong?.albumArt}
            alt={currentSong?.album}
          />
          <div className={`artwork-indicator ${isPlaying ? 'artwork-indicator--active' : ''}`}>
            <div className="indicator-bars">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>

        <div className="track-info">
          <h1 className="track-title">{currentSong?.title}</h1>
          <p className="track-artist">{currentSong?.artist}</p>
        </div>

        {/* Progress */}
        <div className="progress-section">
          <div
            className="progress-bar"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const percent = (e.clientX - rect.left) / rect.width;
              seek(percent * duration);
            }}
          >
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="progress-times">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="controls">
          <button className="control-btn" onClick={previousSong} aria-label="Previous">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="19 20 9 12 19 4 19 20" />
              <line x1="5" y1="19" x2="5" y2="5" />
            </svg>
          </button>

          <button className="control-btn control-btn--play" onClick={togglePlayPause} aria-label={isPlaying ? 'Pause' : 'Play'}>
            {isPlaying ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6 3 20 12 6 21 6 3" />
              </svg>
            )}
          </button>

          <button className="control-btn" onClick={nextSong} aria-label="Next">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 4 15 12 5 20 5 4" />
              <line x1="19" y1="5" x2="19" y2="19" />
            </svg>
          </button>
        </div>

        {/* Volume */}
        <div className="volume-section">
          <button className="volume-icon" onClick={toggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'}>
            {isMuted || volume === 0 ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
          </button>
          <div className="volume-bar-container">
            <input
              type="range"
              className="volume-slider"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Volume"
            />
          </div>
        </div>
      </section>

      {/* Playlist */}
      <section className="playlist">
        <div className="playlist-header">
          <span className="playlist-label">Up Next</span>
        </div>
        <ul className="playlist-list">
          {songs.map((song, index) => (
            <li
              key={song.id}
              className={`playlist-item ${index === currentSongIndex ? 'playlist-item--active' : ''}`}
              onClick={() => selectSong(index)}
            >
              <span className="playlist-index">
                {index === currentSongIndex && isPlaying ? (
                  <span className="playing-indicator">
                    <span></span><span></span><span></span>
                  </span>
                ) : (
                  String(index + 1).padStart(2, '0')
                )}
              </span>
              <div className="playlist-track-info">
                <span className="playlist-track-title">{song.title}</span>
                <span className="playlist-track-artist">{song.artist}</span>
              </div>
              <span className="playlist-album">{song.album}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function App() {
  return (
    <PlayerProvider>
      <Player />
    </PlayerProvider>
  );
}

export default App;
