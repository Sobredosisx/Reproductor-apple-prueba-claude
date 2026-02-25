import './VinylDisc.css';

export function VinylDisc({ isSpinning, albumArt }) {
  return (
    <div className={`vinyl-disc ${isSpinning ? 'spinning' : ''}`}>
      <div className="vinyl-grooves"></div>
      <div className="vinyl-label">
        {albumArt ? (
          <img src={albumArt} alt="Album art" />
        ) : (
          <div className="vinyl-label-default"></div>
        )}
      </div>
      <div className="vinyl-center-hole"></div>
    </div>
  );
}
