import { combineSlices, configureStore as createStore } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';

import { burgerApi } from '../api/burgerApi.js';
import { burgerConstructorSlice } from './burgerConstructor/slice';
import { selectedIngredientSlice } from './selectedIngredient/slice';
import { userSlice } from './user/slice';

const rootReducer = combineSlices(
  burgerApi,
  selectedIngredientSlice,
  burgerConstructorSlice,
  userSlice
);

export const store = createStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(burgerApi.middleware),
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
