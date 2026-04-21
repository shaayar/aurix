import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  theme: 'dark', // 'light', 'dark', 'auto'
  sidebarCollapsed: false,
  mobileMenuOpen: false,
  currentView: 'home', // 'home', 'browse', 'library', 'account'
  playerVisible: true,
  playerMinimized: false,
  notifications: [],
  modals: {
    createPlaylist: false,
    addToPlaylist: false,
    settings: false,
    about: false,
  },
  searchQuery: '',
  searchResults: [],
  isSearching: false,
  loadingStates: {
    songs: false,
    playlists: false,
    albums: false,
    artists: false,
  },
  errors: {
    songs: null,
    playlists: null,
    albums: null,
    artists: null,
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setSidebarCollapsed: (state, action) => {
      state.sidebarCollapsed = action.payload;
    },
    toggleMobileMenu: (state) => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    setMobileMenuOpen: (state, action) => {
      state.mobileMenuOpen = action.payload;
    },
    setCurrentView: (state, action) => {
      state.currentView = action.payload;
    },
    togglePlayer: (state) => {
      state.playerVisible = !state.playerVisible;
    },
    setPlayerVisible: (state, action) => {
      state.playerVisible = action.payload;
    },
    togglePlayerMinimized: (state) => {
      state.playerMinimized = !state.playerMinimized;
    },
    setPlayerMinimized: (state, action) => {
      state.playerMinimized = action.payload;
    },
    openModal: (state, action) => {
      const modalName = action.payload;
      state.modals[modalName] = true;
    },
    closeModal: (state, action) => {
      const modalName = action.payload;
      state.modals[modalName] = false;
    },
    closeAllModals: (state) => {
      Object.keys(state.modals).forEach(key => {
        state.modals[key] = false;
      });
    },
    addNotification: (state, action) => {
      const notification = {
        id: Date.now().toString(),
        ...action.payload,
        timestamp: new Date().toISOString(),
      };
      state.notifications.unshift(notification);
      // Keep only last 10 notifications
      state.notifications = state.notifications.slice(0, 10);
    },
    removeNotification: (state, action) => {
      const id = action.payload;
      state.notifications = state.notifications.filter(n => n.id !== id);
    },
    clearNotifications: (state) => {
      state.notifications = [];
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSearchResults: (state, action) => {
      state.searchResults = action.payload;
    },
    setIsSearching: (state, action) => {
      state.isSearching = action.payload;
    },
    setLoading: (state, action) => {
      const { key, value } = action.payload;
      state.loadingStates[key] = value;
    },
    setError: (state, action) => {
      const { key, value } = action.payload;
      state.errors[key] = value;
    },
    clearError: (state, action) => {
      const key = action.payload;
      state.errors[key] = null;
    },
    clearAllErrors: (state) => {
      Object.keys(state.errors).forEach(key => {
        state.errors[key] = null;
      });
    },
  },
});

export const {
  setTheme,
  toggleSidebar,
  setSidebarCollapsed,
  toggleMobileMenu,
  setMobileMenuOpen,
  setCurrentView,
  togglePlayer,
  setPlayerVisible,
  togglePlayerMinimized,
  setPlayerMinimized,
  openModal,
  closeModal,
  closeAllModals,
  addNotification,
  removeNotification,
  clearNotifications,
  setSearchQuery,
  setSearchResults,
  setIsSearching,
  setLoading,
  setError,
  clearError,
  clearAllErrors,
} = uiSlice.actions;

export default uiSlice.reducer;
