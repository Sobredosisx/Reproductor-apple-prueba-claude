import { usePlayer } from '../../context/PlayerContext';
import { PlayPauseButton } from './PlayPauseButton';
import { SkipButton } from './SkipButton';
import { ProgressBar } from './ProgressBar';
import { VolumeControl } from './VolumeControl';
import { ShuffleButton } from './ShuffleButton';
import { RepeatButton } from './RepeatButton';
import './PlayerControls.css';

export function PlayerControls() {
  const {
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isShuffled,
    repeatMode,
    togglePlayPause,
    seek,
    setVolume,
    toggleMute,
    previousSong,
    nextSong,
    toggleShuffle,
    cycleRepeatMode,
  } = usePlayer();

  return (
    <div className="player-controls">
      <div className="controls-top">
        <ProgressBar
          currentTime={currentTime}
          duration={duration}
          onSeek={seek}
        />
      </div>

      <div className="controls-bottom">
        <div className="controls-left">
          <ShuffleButton isActive={isShuffled} onClick={toggleShuffle} />
        </div>

        <div className="controls-center">
          <SkipButton direction="previous" onClick={previousSong} />
          <PlayPauseButton isPlaying={isPlaying} onClick={togglePlayPause} />
          <SkipButton direction="next" onClick={nextSong} />
        </div>

        <div className="controls-right">
          <RepeatButton mode={repeatMode} onClick={cycleRepeatMode} />
          <VolumeControl
            volume={volume}
            isMuted={isMuted}
            onVolumeChange={setVolume}
            onToggleMute={toggleMute}
          />
        </div>
      </div>
    </div>
  );
}
