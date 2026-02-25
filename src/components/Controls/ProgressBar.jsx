import { useRef } from 'react';
import { formatTime } from '../../utils/formatTime';
import './ProgressBar.css';

export function ProgressBar({ currentTime, duration, onSeek }) {
  const progressRef = useRef(null);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleClick = (e) => {
    if (!progressRef.current || duration === 0) return;

    const rect = progressRef.current.getBoundingClientRect();
    const clickPosition = (e.clientX - rect.left) / rect.width;
    const newTime = clickPosition * duration;
    onSeek(Math.max(0, Math.min(duration, newTime)));
  };

  const handleDrag = (e) => {
    if (e.buttons !== 1) return;
    handleClick(e);
  };

  return (
    <div className="progress-container">
      <span className="time-display current">{formatTime(currentTime)}</span>
      <div
        ref={progressRef}
        className="progress-bar"
        onClick={handleClick}
        onMouseMove={handleDrag}
      >
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          >
            <div className="progress-handle"></div>
          </div>
        </div>
      </div>
      <span className="time-display duration">{formatTime(duration)}</span>
    </div>
  );
}
