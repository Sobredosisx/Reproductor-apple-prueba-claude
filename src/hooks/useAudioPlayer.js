import { useState, useRef, useEffect, useCallback } from 'react';

export function useAudioPlayer(songs) {
  const audioRef = useRef(new Audio());

  // Playback state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Volume state
  const [volume, setVolumeState] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);

  // Playlist state
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isShuffled, setIsShuffled] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState([]);
  const [repeatMode, setRepeatMode] = useState('off'); // 'off' | 'all' | 'one'

  const currentSong = songs[currentSongIndex];

  // Shuffle array utility
  const shuffleArray = useCallback((array) => {
    const shuffled = [...array.keys()];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, []);

  // Load song
  useEffect(() => {
    if (currentSong) {
      audioRef.current.src = currentSong.url;
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      }
    }
  }, [currentSongIndex, currentSong]);

  // Set up audio event listeners
  useEffect(() => {
    const audio = audioRef.current;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleEnded = () => {
      handleSongEnd();
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, [repeatMode, currentSongIndex, songs.length, isShuffled, shuffledOrder]);

  // Handle song end based on repeat mode
  const handleSongEnd = useCallback(() => {
    if (repeatMode === 'one') {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(console.error);
    } else if (repeatMode === 'all') {
      const nextIndex = getNextIndex();
      setCurrentSongIndex(nextIndex);
    } else {
      // repeatMode === 'off'
      if (currentSongIndex < songs.length - 1) {
        setCurrentSongIndex(currentSongIndex + 1);
      } else {
        setIsPlaying(false);
      }
    }
  }, [repeatMode, currentSongIndex, songs.length, isShuffled, shuffledOrder]);

  // Get next song index (considering shuffle)
  const getNextIndex = useCallback(() => {
    if (isShuffled && shuffledOrder.length > 0) {
      const currentShufflePosition = shuffledOrder.indexOf(currentSongIndex);
      const nextPosition = (currentShufflePosition + 1) % shuffledOrder.length;
      return shuffledOrder[nextPosition];
    }
    return (currentSongIndex + 1) % songs.length;
  }, [isShuffled, shuffledOrder, currentSongIndex, songs.length]);

  // Get previous song index (considering shuffle)
  const getPreviousIndex = useCallback(() => {
    if (isShuffled && shuffledOrder.length > 0) {
      const currentShufflePosition = shuffledOrder.indexOf(currentSongIndex);
      const prevPosition = currentShufflePosition - 1 < 0
        ? shuffledOrder.length - 1
        : currentShufflePosition - 1;
      return shuffledOrder[prevPosition];
    }
    return currentSongIndex - 1 < 0 ? songs.length - 1 : currentSongIndex - 1;
  }, [isShuffled, shuffledOrder, currentSongIndex, songs.length]);

  // Playback controls
  const play = useCallback(async () => {
    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch (error) {
      console.error('Error playing audio:', error);
    }
  }, []);

  const pause = useCallback(() => {
    audioRef.current.pause();
    setIsPlaying(false);
  }, []);

  const togglePlayPause = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, play, pause]);

  const seek = useCallback((time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  }, []);

  // Volume controls
  const setVolume = useCallback((newVolume) => {
    const clampedVolume = Math.max(0, Math.min(1, newVolume));
    audioRef.current.volume = clampedVolume;
    setVolumeState(clampedVolume);
    if (clampedVolume > 0) {
      setIsMuted(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (isMuted) {
      audioRef.current.volume = volume;
      setIsMuted(false);
    } else {
      audioRef.current.volume = 0;
      setIsMuted(true);
    }
  }, [isMuted, volume]);

  // Playlist controls
  const nextSong = useCallback(() => {
    const nextIndex = getNextIndex();
    setCurrentSongIndex(nextIndex);
  }, [getNextIndex]);

  const previousSong = useCallback(() => {
    // If more than 3 seconds in, restart current song
    if (currentTime > 3) {
      seek(0);
    } else {
      const prevIndex = getPreviousIndex();
      setCurrentSongIndex(prevIndex);
    }
  }, [currentTime, seek, getPreviousIndex]);

  const selectSong = useCallback((index) => {
    setCurrentSongIndex(index);
    play();
  }, [play]);

  // Shuffle control
  const toggleShuffle = useCallback(() => {
    if (!isShuffled) {
      const newOrder = shuffleArray(songs);
      setShuffledOrder(newOrder);
    }
    setIsShuffled(!isShuffled);
  }, [isShuffled, songs, shuffleArray]);

  // Repeat control
  const cycleRepeatMode = useCallback(() => {
    const modes = ['off', 'all', 'one'];
    const currentIndex = modes.indexOf(repeatMode);
    const nextIndex = (currentIndex + 1) % modes.length;
    setRepeatMode(modes[nextIndex]);
  }, [repeatMode]);

  return {
    // State
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    currentSong,
    currentSongIndex,
    isShuffled,
    repeatMode,
    songs,

    // Actions
    play,
    pause,
    togglePlayPause,
    seek,
    setVolume,
    toggleMute,
    nextSong,
    previousSong,
    selectSong,
    toggleShuffle,
    cycleRepeatMode,

    // Ref
    audioRef,
  };
}
