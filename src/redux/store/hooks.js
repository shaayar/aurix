import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';

// User hooks
export const useUser = () => useSelector(state => state.user);
export const useAuth = () => {
  const user = useUser();
  return {
    isAuthenticated: user.isAuthenticated,
    user: user.user,
    isLoading: user.isLoading,
    error: user.error,
    preferences: user.preferences,
  };
};

// Music hooks
export const useMusic = () => useSelector(state => state.music);
export const useCurrentSong = () => useSelector(state => state.music.currentSong);
export const usePlayback = () => {
  const music = useMusic();
  return {
    isPlaying: music.isPlaying,
    currentTime: music.currentTime,
    duration: music.duration,
    volume: music.volume,
    isMuted: music.isMuted,
    isShuffled: music.isShuffled,
    repeatMode: music.repeatMode,
  };
};
export const useQueue = () => {
  const music = useMusic();
  return {
    queue: music.queue,
    currentIndex: music.currentIndex,
    currentSong: music.currentSong,
  };
};
export const useFavorites = () => useSelector(state => state.music.favorites);
export const useRecentlyPlayed = () => useSelector(state => state.music.recentlyPlayed);

// Playlist hooks
export const usePlaylists = () => useSelector(state => state.playlist);
export const useCurrentPlaylist = () => useSelector(state => state.playlist.currentPlaylist);

// UI hooks
export const useUI = () => useSelector(state => state.ui);
export const useTheme = () => useSelector(state => state.ui.theme);
export const useSidebar = () => {
  const ui = useUI();
  return {
    collapsed: ui.sidebarCollapsed,
    mobileMenuOpen: ui.mobileMenuOpen,
  };
};
export const useModals = () => useSelector(state => state.ui.modals);
export const useNotifications = () => useSelector(state => state.ui.notifications);
export const useSearch = () => {
  const ui = useUI();
  return {
    query: ui.searchQuery,
    results: ui.searchResults,
    isSearching: ui.isSearching,
  };
};

// Custom hooks with dispatch
export const useMusicActions = () => {
  const dispatch = useDispatch();
  
  return useCallback({
    playSong: (song) => dispatch({ type: 'music/playSong', payload: song }),
    pauseSong: () => dispatch({ type: 'music/pauseSong' }),
    resumeSong: () => dispatch({ type: 'music/resumeSong' }),
    togglePlayPause: () => dispatch({ type: 'music/togglePlayPause' }),
    setVolume: (volume) => dispatch({ type: 'music/setVolume', payload: volume }),
    toggleMute: () => dispatch({ type: 'music/toggleMute' }),
    setProgress: (time) => dispatch({ type: 'music/setProgress', payload: time }),
    nextSong: () => dispatch({ type: 'music/nextSong' }),
    previousSong: () => dispatch({ type: 'music/previousSong' }),
    toggleShuffle: () => dispatch({ type: 'music/toggleShuffle' }),
    cycleRepeatMode: () => dispatch({ type: 'music/cycleRepeatMode' }),
    setQueue: (queue) => dispatch({ type: 'music/setQueue', payload: queue }),
    toggleFavorite: (songId) => dispatch({ type: 'music/toggleFavorite', payload: songId }),
  }, [dispatch]);
};

export const usePlaylistActions = () => {
  const dispatch = useDispatch();
  
  return useCallback({
    createPlaylist: (playlist) => dispatch({ type: 'playlist/createPlaylist', payload: playlist }),
    updatePlaylist: (id, updates) => dispatch({ type: 'playlist/updatePlaylist', payload: { id, updates } }),
    deletePlaylist: (id) => dispatch({ type: 'playlist/deletePlaylist', payload: id }),
    setCurrentPlaylist: (id) => dispatch({ type: 'playlist/setCurrentPlaylist', payload: id }),
    addSongToPlaylist: (playlistId, song) => dispatch({ type: 'playlist/addSongToPlaylist', payload: { playlistId, song } }),
    removeSongFromPlaylist: (playlistId, songId) => dispatch({ type: 'playlist/removeSongFromPlaylist', payload: { playlistId, songId } }),
  }, [dispatch]);
};

export const useUIActions = () => {
  const dispatch = useDispatch();
  
  return useCallback({
    setTheme: (theme) => dispatch({ type: 'ui/setTheme', payload: theme }),
    toggleSidebar: () => dispatch({ type: 'ui/toggleSidebar' }),
    toggleMobileMenu: () => dispatch({ type: 'ui/toggleMobileMenu' }),
    setCurrentView: (view) => dispatch({ type: 'ui/setCurrentView', payload: view }),
    openModal: (modalName) => dispatch({ type: 'ui/openModal', payload: modalName }),
    closeModal: (modalName) => dispatch({ type: 'ui/closeModal', payload: modalName }),
    addNotification: (notification) => dispatch({ type: 'ui/addNotification', payload: notification }),
    setSearchQuery: (query) => dispatch({ type: 'ui/setSearchQuery', payload: query }),
  }, [dispatch]);
};

export const useAuthActions = () => {
  const dispatch = useDispatch();
  
  return useCallback({
    loginStart: () => dispatch({ type: 'user/loginStart' }),
    loginSuccess: (user) => dispatch({ type: 'user/loginSuccess', payload: user }),
    loginFailure: (error) => dispatch({ type: 'user/loginFailure', payload: error }),
    logout: () => dispatch({ type: 'user/logout' }),
    updateProfile: (updates) => dispatch({ type: 'user/updateProfile', payload: updates }),
    updatePreferences: (preferences) => dispatch({ type: 'user/updatePreferences', payload: preferences }),
  }, [dispatch]);
};
