import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { TIngredient } from '@/types';

type TSelectedIngredientState = {
  selectedIngredient: null | TIngredient;
};

const initialState: TSelectedIngredientState = {
  selectedIngredient: null,
};

export const selectedIngredientSlice = createSlice({
  name: 'selectedIngredient',
  initialState,
  reducers: {
    selectIngredient: (state, action: PayloadAction<TIngredient>) => {
      state.selectedIngredient = action.payload;
    },
    clearSelectedIngredient: (state) => {
      state.selectedIngredient = null;
    },
  },
  selectors: {
    getSelectedIngredient: (state) => state.selectedIngredient,
  },
});

export const { selectIngredient, clearSelectedIngredient } =
  selectedIngredientSlice.actions;
export const { getSelectedIngredient } = selectedIngredientSlice.selectors;
