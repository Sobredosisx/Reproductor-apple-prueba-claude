import './ModeButton.css';

export function RepeatButton({ mode, onClick }) {
  const isActive = mode !== 'off';

  return (
    <button
      className={`mode-button ${isActive ? 'active' : ''}`}
      onClick={onClick}
      aria-label={`Repeat mode: ${mode}`}
    >
      {mode === 'one' ? (
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path
            fill="currentColor"
            d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"
          />
          <text x="12" y="14" fontSize="8" fill="currentColor" textAnchor="middle">1</text>
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path
            fill="currentColor"
            d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"
          />
        </svg>
      )}
    </button>
  );
}
