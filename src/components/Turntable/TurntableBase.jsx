import './TurntableBase.css';

export function TurntableBase({ children, isPoweredOn, onPowerToggle }) {
  return (
    <div className="turntable-base">
      <div className="turntable-surface">
        <div className="platter">
          {children}
        </div>
        <div className="speed-indicator">
          <span className="rpm-label">33⅓</span>
        </div>
      </div>
      <button
        className={`power-button ${isPoweredOn ? 'on' : 'off'}`}
        onClick={onPowerToggle}
        aria-label={isPoweredOn ? 'Turn off' : 'Turn on'}
      >
        <div className="power-icon">
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path
              fill="currentColor"
              d="M12 3v10h-1V3h1zm4.83 2.17l-.71.71A6.97 6.97 0 0119 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.47 1.28-4.64 3.22-5.88l-.71-.71A7.97 7.97 0 004 12c0 4.42 3.58 8 8 8s8-3.58 8-8c0-2.76-1.4-5.2-3.53-6.64l-.64-.19z"
            />
          </svg>
        </div>
        <div className="led"></div>
      </button>
    </div>
  );
}
