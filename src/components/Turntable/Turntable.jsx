import { useState } from 'react';
import { usePlayer } from '../../context/PlayerContext';
import { TurntableBase } from './TurntableBase';
import { VinylDisc } from './VinylDisc';
import { ToneArm } from './ToneArm';
import './Turntable.css';

export function Turntable() {
  const { isPlaying, currentSong, togglePlayPause } = usePlayer();
  const [isPoweredOn, setIsPoweredOn] = useState(true);

  const handlePowerToggle = () => {
    setIsPoweredOn(!isPoweredOn);
  };

  const handleDiscClick = () => {
    if (isPoweredOn) {
      togglePlayPause();
    }
  };

  const shouldSpin = isPoweredOn && isPlaying;

  return (
    <div className="turntable-container">
      <TurntableBase isPoweredOn={isPoweredOn} onPowerToggle={handlePowerToggle}>
        <div className="turntable-inner" onClick={handleDiscClick}>
          <VinylDisc
            isSpinning={shouldSpin}
            albumArt={currentSong?.albumArt}
          />
        </div>
        <ToneArm isPlaying={shouldSpin} />
      </TurntableBase>
    </div>
  );
}
