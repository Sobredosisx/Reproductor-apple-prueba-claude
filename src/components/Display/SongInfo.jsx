import { usePlayer } from '../../context/PlayerContext';
import './SongInfo.css';

export function SongInfo() {
  const { currentSong } = usePlayer();

  if (!currentSong) {
    return (
      <div className="song-info">
        <div className="song-info-empty">No song selected</div>
      </div>
    );
  }

  return (
    <div className="song-info">
      <div className="song-artwork">
        <img src={currentSong.albumArt} alt={`${currentSong.album} cover`} />
      </div>
      <div className="song-details">
        <h2 className="song-title">{currentSong.title}</h2>
        <p className="song-artist">{currentSong.artist}</p>
        <p className="song-album">{currentSong.album}</p>
      </div>
    </div>
  );
}
