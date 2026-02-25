import { createContext, useContext } from 'react';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import { songs as defaultSongs } from '../data/songs';

const PlayerContext = createContext(null);

export function PlayerProvider({ children, songs = defaultSongs }) {
  const player = useAudioPlayer(songs);

  return (
    <PlayerContext.Provider value={player}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
}
