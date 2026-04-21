import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  playlists: [],
  currentPlaylist: null,
  isLoading: false,
  error: null,
  recentlyCreated: [],
};

const playlistSlice = createSlice({
  name: 'playlist',
  initialState,
  reducers: {
    createPlaylist: (state, action) => {
      const newPlaylist = {
        id: Date.now().toString(),
        name: action.payload.name,
        description: action.payload.description || '',
        songs: action.payload.songs || [],
        coverImage: action.payload.coverImage || null,
        isPublic: action.payload.isPublic || false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        duration: 0,
        songCount: action.payload.songs?.length || 0,
      };
      state.playlists.push(newPlaylist);
      state.recentlyCreated.unshift(newPlaylist);
      // Keep only last 10 recently created
      state.recentlyCreated = state.recentlyCreated.slice(0, 10);
    },
    updatePlaylist: (state, action) => {
      const { id, updates } = action.payload;
      const playlistIndex = state.playlists.findIndex(p => p.id === id);
      if (playlistIndex >= 0) {
        state.playlists[playlistIndex] = {
          ...state.playlists[playlistIndex],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        if (state.currentPlaylist?.id === id) {
          state.currentPlaylist = state.playlists[playlistIndex];
        }
      }
    },
    deletePlaylist: (state, action) => {
      const id = action.payload;
      state.playlists = state.playlists.filter(p => p.id !== id);
      state.recentlyCreated = state.recentlyCreated.filter(p => p.id !== id);
      if (state.currentPlaylist?.id === id) {
        state.currentPlaylist = null;
      }
    },
    setCurrentPlaylist: (state, action) => {
      state.currentPlaylist = state.playlists.find(p => p.id === action.payload) || null;
    },
    addSongToPlaylist: (state, action) => {
      const { playlistId, song } = action.payload;
      const playlistIndex = state.playlists.findIndex(p => p.id === playlistId);
      if (playlistIndex >= 0) {
        const playlist = state.playlists[playlistIndex];
        // Check if song already exists
        if (!playlist.songs.find(s => s.id === song.id)) {
          playlist.songs.push(song);
          playlist.songCount = playlist.songs.length;
          playlist.updatedAt = new Date().toISOString();
          
          // Update duration if song has duration
          if (song.duration) {
            playlist.duration += song.duration;
          }
        }
      }
    },
    removeSongFromPlaylist: (state, action) => {
      const { playlistId, songId } = action.payload;
      const playlistIndex = state.playlists.findIndex(p => p.id === playlistId);
      if (playlistIndex >= 0) {
        const playlist = state.playlists[playlistIndex];
        const songIndex = playlist.songs.findIndex(s => s.id === songId);
        if (songIndex >= 0) {
          const song = playlist.songs[songIndex];
          playlist.songs.splice(songIndex, 1);
          playlist.songCount = playlist.songs.length;
          playlist.updatedAt = new Date().toISOString();
          
          // Update duration if song had duration
          if (song.duration) {
            playlist.duration -= song.duration;
          }
        }
      }
    },
    reorderPlaylistSongs: (state, action) => {
      const { playlistId, fromIndex, toIndex } = action.payload;
      const playlistIndex = state.playlists.findIndex(p => p.id === playlistId);
      if (playlistIndex >= 0) {
        const playlist = state.playlists[playlistIndex];
        const [movedSong] = playlist.songs.splice(fromIndex, 1);
        playlist.songs.splice(toIndex, 0, movedSong);
        playlist.updatedAt = new Date().toISOString();
      }
    },
    duplicatePlaylist: (state, action) => {
      const { playlistId, newName } = action.payload;
      const originalPlaylist = state.playlists.find(p => p.id === playlistId);
      if (originalPlaylist) {
        const duplicatedPlaylist = {
          ...originalPlaylist,
          id: Date.now().toString(),
          name: newName || `${originalPlaylist.name} (Copy)`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        state.playlists.push(duplicatedPlaylist);
      }
    },
    togglePlaylistPublic: (state, action) => {
      const playlistId = action.payload;
      const playlistIndex = state.playlists.findIndex(p => p.id === playlistId);
      if (playlistIndex >= 0) {
        state.playlists[playlistIndex].isPublic = !state.playlists[playlistIndex].isPublic;
        state.playlists[playlistIndex].updatedAt = new Date().toISOString();
      }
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
  createPlaylist,
  updatePlaylist,
  deletePlaylist,
  setCurrentPlaylist,
  addSongToPlaylist,
  removeSongFromPlaylist,
  reorderPlaylistSongs,
  duplicatePlaylist,
  togglePlaylistPublic,
  setLoading,
  setError,
  clearError,
} = playlistSlice.actions;

export default playlistSlice.reducer;
