import './SkipButton.css';

export function SkipButton({ direction, onClick }) {
  const isPrevious = direction === 'previous';

  return (
    <button
      className={`skip-button ${direction}`}
      onClick={onClick}
      aria-label={isPrevious ? 'Previous track' : 'Next track'}
    >
      <svg viewBox="0 0 24 24" width="22" height="22">
        {isPrevious ? (
          <>
            <path d="M6 6h2v12H6z" fill="currentColor" />
            <path d="M9.5 12l8.5 6V6z" fill="currentColor" />
          </>
        ) : (
          <>
            <path d="M16 6h2v12h-2z" fill="currentColor" />
            <path d="M6 18l8.5-6L6 6z" fill="currentColor" />
          </>
        )}
      </svg>
    </button>
  );
}
