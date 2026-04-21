import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentSong: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.7,
  isMuted: false,
  isShuffled: false,
  repeatMode: 'off', // 'off', 'one', 'all'
  queue: [],
  currentIndex: 0,
  isLoading: false,
  error: null,
  recentlyPlayed: [],
  favorites: [],
  playbackHistory: [],
};

const musicSlice = createSlice({
  name: 'music',
  initialState,
  reducers: {
    playSong: (state, action) => {
      state.currentSong = action.payload;
      state.isPlaying = true;
      state.currentTime = 0;
      
      // Add to playback history
      if (action.payload) {
        state.playbackHistory.unshift({
          song: action.payload,
          timestamp: Date.now(),
        });
        // Keep only last 50 items
        state.playbackHistory = state.playbackHistory.slice(0, 50);
      }
    },
    pauseSong: (state) => {
      state.isPlaying = false;
    },
    resumeSong: (state) => {
      state.isPlaying = true;
    },
    togglePlayPause: (state) => {
      state.isPlaying = !state.isPlaying;
    },
    setVolume: (state, action) => {
      state.volume = action.payload;
      state.isMuted = action.payload === 0;
    },
    toggleMute: (state) => {
      state.isMuted = !state.isMuted;
    },
    setProgress: (state, action) => {
      state.currentTime = action.payload;
    },
    setDuration: (state, action) => {
      state.duration = action.payload;
    },
    nextSong: (state) => {
      if (state.queue.length > 0) {
        if (state.isShuffled) {
          // Get random song from queue
          const randomIndex = Math.floor(Math.random() * state.queue.length);
          state.currentSong = state.queue[randomIndex];
          state.currentIndex = randomIndex;
        } else {
          // Get next song in queue
          const nextIndex = (state.currentIndex + 1) % state.queue.length;
          state.currentSong = state.queue[nextIndex];
          state.currentIndex = nextIndex;
        }
        state.currentTime = 0;
        state.isPlaying = true;
      }
    },
    previousSong: (state) => {
      if (state.queue.length > 0) {
        if (state.isShuffled) {
          // Get random song from queue
          const randomIndex = Math.floor(Math.random() * state.queue.length);
          state.currentSong = state.queue[randomIndex];
          state.currentIndex = randomIndex;
        } else {
          // Get previous song in queue
          const prevIndex = state.currentIndex === 0 ? state.queue.length - 1 : state.currentIndex - 1;
          state.currentSong = state.queue[prevIndex];
          state.currentIndex = prevIndex;
        }
        state.currentTime = 0;
        state.isPlaying = true;
      }
    },
    toggleShuffle: (state) => {
      state.isShuffled = !state.isShuffled;
    },
    setRepeatMode: (state, action) => {
      state.repeatMode = action.payload;
    },
    cycleRepeatMode: (state) => {
      const modes = ['off', 'one', 'all'];
      const currentIndex = modes.indexOf(state.repeatMode);
      state.repeatMode = modes[(currentIndex + 1) % modes.length];
    },
    setQueue: (state, action) => {
      state.queue = action.payload;
      state.currentIndex = 0;
      if (action.payload.length > 0) {
        state.currentSong = action.payload[0];
      }
    },
    addToQueue: (state, action) => {
      state.queue.push(action.payload);
    },
    removeFromQueue: (state, action) => {
      const index = action.payload;
      if (index >= 0 && index < state.queue.length) {
        state.queue.splice(index, 1);
        // Adjust current index if necessary
        if (index < state.currentIndex) {
          state.currentIndex -= 1;
        } else if (index === state.currentIndex && state.currentIndex >= state.queue.length) {
          state.currentIndex = state.queue.length - 1;
        }
      }
    },
    clearQueue: (state) => {
      state.queue = [];
      state.currentIndex = 0;
      state.currentSong = null;
      state.isPlaying = false;
    },
    toggleFavorite: (state, action) => {
      const songId = action.payload;
      const index = state.favorites.findIndex(fav => fav.id === songId);
      if (index >= 0) {
        state.favorites.splice(index, 1);
      } else {
        // Find song in queue or current song
        const song = state.currentSong?.id === songId ? state.currentSong : 
                     state.queue.find(s => s.id === songId);
        if (song) {
          state.favorites.push(song);
        }
      }
    },
    addToRecentlyPlayed: (state, action) => {
      const song = action.payload;
      // Remove if already exists
      state.recentlyPlayed = state.recentlyPlayed.filter(s => s.id !== song.id);
      // Add to beginning
      state.recentlyPlayed.unshift(song);
      // Keep only last 20 items
      state.recentlyPlayed = state.recentlyPlayed.slice(0, 20);
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  playSong,
  pauseSong,
  resumeSong,
  togglePlayPause,
  setVolume,
  toggleMute,
  setProgress,
  setDuration,
  nextSong,
  previousSong,
  toggleShuffle,
  setRepeatMode,
  cycleRepeatMode,
  setQueue,
  addToQueue,
  removeFromQueue,
  clearQueue,
  toggleFavorite,
  addToRecentlyPlayed,
  setLoading,
  setError,
  clearError,
} = musicSlice.actions;

export default musicSlice.reducer;
