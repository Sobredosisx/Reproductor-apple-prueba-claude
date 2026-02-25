import { usePlayer } from '../../context/PlayerContext';
import './Playlist.css';

export function Playlist() {
  const { songs, currentSongIndex, selectSong, isPlaying } = usePlayer();

  return (
    <div className="playlist">
      <h3 className="playlist-header">Playlist</h3>
      <ul className="playlist-list">
        {songs.map((song, index) => (
          <li
            key={song.id}
            className={`playlist-item ${index === currentSongIndex ? 'active' : ''}`}
            onClick={() => selectSong(index)}
          >
            <div className="playlist-item-artwork">
              <img src={song.albumArt} alt={song.album} />
              {index === currentSongIndex && isPlaying && (
                <div className="playing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              )}
            </div>
            <div className="playlist-item-info">
              <span className="playlist-item-title">{song.title}</span>
              <span className="playlist-item-artist">{song.artist}</span>
            </div>
            <span className="playlist-item-number">{index + 1}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
