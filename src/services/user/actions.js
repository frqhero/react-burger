import { createAsyncThunk } from '@reduxjs/toolkit';

import { burgerApi } from '@/api/burgerApi';
import { setIsAuthChecked, setUser } from '@services/user/slice';

export const checkUserAuth = createAsyncThunk(
  'user/checkUserAuth',
  async (_, { dispatch }) => {
    try {
      if (localStorage.getItem('accessToken')) {
        const getUserThunk = burgerApi.endpoints.getUser.initiate(undefined, {
          forceRefetch: true,
        });
        const response = await dispatch(getUserThunk);

        if (response.data) {
          dispatch(setUser(response.data));
        }
      }
    } finally {
      dispatch(setIsAuthChecked(true));
    }
  }
);
