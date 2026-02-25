import './ToneArm.css';

export function ToneArm({ isPlaying }) {
  return (
    <div className={`tone-arm ${isPlaying ? 'playing' : 'resting'}`}>
      <div className="arm-base">
        <div className="arm-pivot"></div>
      </div>
      <div className="arm-horizontal">
        <div className="arm-counterweight"></div>
      </div>
      <div className="arm-head">
        <div className="cartridge"></div>
        <div className="stylus"></div>
      </div>
    </div>
  );
}
