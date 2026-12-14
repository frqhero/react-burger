import { combineSlices, configureStore as createStore } from '@reduxjs/toolkit';

import { burgerApi } from '../api/burgerApi.js';
import { burgerConstructorSlice } from './burgerConstructor/slice.js';
import { selectedIngredientSlice } from './selectedIngredient/slice.js';
import { userSlice } from './user/slice.js';

const rootReducer = combineSlices(
  burgerApi,
  selectedIngredientSlice,
  burgerConstructorSlice,
  userSlice
);

export const configureStore = (initialState) => {
  return createStore({
    reducer: rootReducer,
    preloadedState: initialState,
    middleware: (getDefaultMiddleware) => {
      // Подключаем через middleware
      return getDefaultMiddleware().concat(burgerApi.middleware);
    },
  });
};
