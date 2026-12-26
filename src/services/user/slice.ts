import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { TUser } from '@/types';

type TUserState = {
  user: null | TUser;
  isAuthChecked: boolean;
};

const initialState: TUserState = {
  user: null,
  isAuthChecked: false,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<null | TUser>) => {
      state.user = action.payload;
    },
    setIsAuthChecked: (state, action: PayloadAction<boolean>) => {
      state.isAuthChecked = action.payload;
    },
  },
  selectors: {
    selectUser: (state) => state.user,
    selectIsAuthChecked: (state) => state.isAuthChecked,
  },
  // extraReducers: (builder) => { },
});

export const { setUser, setIsAuthChecked } = userSlice.actions;
export const { selectUser, selectIsAuthChecked } = userSlice.selectors;
