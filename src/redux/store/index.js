import { configureStore } from '@reduxjs/toolkit';
import userSlice from './slices/userSlice';
import musicSlice from './slices/musicSlice';
import playlistSlice from './slices/playlistSlice';
import uiSlice from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    user: userSlice,
    music: musicSlice,
    playlist: playlistSlice,
    ui: uiSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export default store;
