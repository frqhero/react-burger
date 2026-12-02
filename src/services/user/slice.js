import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  isAuthChecked: false,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setIsAuthChecked: (state, action) => {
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
