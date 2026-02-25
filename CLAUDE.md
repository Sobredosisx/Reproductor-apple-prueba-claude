# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (http://localhost:5173)
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

## Architecture

This is a React music player with a visual turntable interface, built with Vite.

### State Management

All audio/player state flows through a single pattern:
- `useAudioPlayer` hook (`src/hooks/useAudioPlayer.js`) - Core audio logic using HTML5 Audio API
- `PlayerContext` (`src/context/PlayerContext.jsx`) - Wraps the hook and provides state via `usePlayer()`

Components consume state with `const { isPlaying, currentSong, togglePlayPause, ... } = usePlayer()`.

### Component Organization

- **Turntable/** - Visual turntable components (VinylDisc, ToneArm, TurntableBase)
- **Controls/** - Playback controls (PlayerControls composes PlayPauseButton, ProgressBar, VolumeControl, ShuffleButton, RepeatButton)
- **Display/** - Song info and playlist views

### CSS Animations

All keyframe animations are centralized in `src/styles/animations.css`:
- `spin-vinyl` - Disc rotation at 33⅓ RPM
- `arm-wobble` - Subtle tone arm movement during playback
- `led-pulse` - Power indicator pulse

CSS variables are in `src/styles/variables.css`.

### Adding Songs

Edit `src/data/songs.js`. Each song requires: `id`, `title`, `artist`, `album`, `url`, `albumArt`.
