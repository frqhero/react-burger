import {
  createSelector,
  createSlice,
  nanoid,
  type PayloadAction,
} from '@reduxjs/toolkit';

import type { TConstructorIngredient, TIngredient } from '@/types';

type TConstructorState = {
  bun: TConstructorIngredient | null;
  ingredients: TConstructorIngredient[];
};

const initialState: TConstructorState = {
  bun: null,
  ingredients: [],
};

export const burgerConstructorSlice = createSlice({
  name: 'burgerConstructor',
  initialState,
  reducers: {
    addIngredient: {
      reducer: (state, action: PayloadAction<TConstructorIngredient>) => {
        const item = action.payload;
        const itsBun = item.type === 'bun';
        if (itsBun) {
          state.bun = item;
        } else {
          state.ingredients.push(item);
        }
      },
      prepare: (item: TIngredient) => ({
        payload: {
          ...item,
          uniqueId: nanoid(),
        },
      }),
    },
    removeIngredient: (state, action: PayloadAction<string>) => {
      state.ingredients = state.ingredients.filter(
        (el) => el.uniqueId !== action.payload
      );
    },
    reorderIngredients: (
      state,
      action: PayloadAction<{ draggedId: string; targetId: string }>
    ) => {
      const draggedIndex = state.ingredients.findIndex(
        (el) => el.uniqueId === action.payload.draggedId
      );
      const targetIndex = state.ingredients.findIndex(
        (el) => el.uniqueId === action.payload.targetId
      );
      const [draggedIngredient] = state.ingredients.splice(draggedIndex, 1);
      state.ingredients.splice(targetIndex, 0, draggedIngredient);
    },
    clearConstructor: (state) => {
      state.bun = null;
      state.ingredients = [];
    },
  },
  selectors: {
    getBun: (state) => state.bun,
    getIngredients: (state) => state.ingredients,
  },
});

export const { addIngredient, removeIngredient, reorderIngredients, clearConstructor } =
  burgerConstructorSlice.actions;
export const { getBun, getIngredients } = burgerConstructorSlice.selectors;

export const getConstructorCounts = createSelector(
  [getBun, getIngredients],
  (bun, ingredients) => {
    const counts: Record<string, number> = {};
    if (bun !== null) {
      counts[bun._id] = 2;
    }
    for (const ingredient of ingredients) {
      counts[ingredient._id] = (counts[ingredient._id] ?? 0) + 1;
    }
    return counts;
  }
);

export const getPrice = createSelector([getBun, getIngredients], (bun, ingredients) => {
  return [...(bun === null ? [] : [bun, bun]), ...ingredients].reduce(
    (accumulator, current) => {
      return accumulator + current.price;
    },
    0
  );
});
