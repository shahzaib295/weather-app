import { configureStore } from '@reduxjs/toolkit';
import searchReducer from './feature/search/searchSlice.ts';
import weatherReducer from './feature/weather/weatherSlice.ts';

export const store = configureStore({
  reducer: {
    search: searchReducer,
    weather: weatherReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
