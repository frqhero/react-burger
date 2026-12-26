import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';

import { API_URL } from '@/utils/constants';

import type {
  TAuthResponse,
  TIngredient,
  TMessageResponse,
  TOrderResponse,
  TRefreshResponse,
  TUser,
  TUserResponse,
} from '@/types';

const baseUrl = API_URL + '/api';

const ingredientsQuery = {
  query: (): FetchArgs => {
    return {
      url: '/ingredients',
    };
  },
  transformResponse: (response: {
    success: boolean;
    data: TIngredient[];
  }): TIngredient[] => response.data,
};

const createOrderQuery = {
  query: (orderData: { ingredients: string[] }): FetchArgs => ({
    url: '/orders',
    method: 'POST',
    body: orderData,
  }),
};

const registerQuery = {
  query: (values: TUser & { password: string }): FetchArgs => ({
    url: '/auth/register',
    method: 'POST',
    body: values,
  }),
  transformResponse: (response: TAuthResponse): TUser => {
    localStorage.setItem('accessToken', response.accessToken);
    localStorage.setItem('refreshToken', response.refreshToken);
    return response.user;
  },
};

const loginQuery = {
  query: (values: { email: string; password: string }): FetchArgs => ({
    url: '/auth/login',
    method: 'POST',
    body: values,
  }),
  transformResponse: (response: TAuthResponse): TUser => {
    localStorage.setItem('accessToken', response.accessToken);
    localStorage.setItem('refreshToken', response.refreshToken);
    return response.user;
  },
};

const logoutQuery = {
  query: (): FetchArgs => ({
    url: '/auth/logout',
    method: 'POST',
    body: { token: localStorage.getItem('refreshToken') },
  }),
  transformResponse: (): void => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },
};

const forgotPassword = {
  query: (email: string): FetchArgs => ({
    url: '/password-reset',
    method: 'POST',
    body: { email },
  }),
};

const passwordReset = {
  query: (values: { password: string; token: string }): FetchArgs => ({
    url: '/password-reset/reset',
    method: 'POST',
    body: values,
  }),
};

const getUser = {
  query: (): FetchArgs => ({
    url: '/auth/user',
    method: 'GET',
  }),
  transformResponse: (response: TUserResponse): TUser => {
    return response.user;
  },
};

const patchUser = {
  query: (values: TUser & { password: string }): FetchArgs => ({
    url: '/auth/user',
    method: 'PATCH',
    body: values,
  }),
  transformResponse: (response: TUserResponse): TUser => {
    return response.user;
  },
};

const baseQuery = fetchBaseQuery({ baseUrl });

const fetchBaseQueryWrapper: BaseQueryFn<
  FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const { url, method = 'GET', ...rest } = args;
  const token = localStorage.getItem('accessToken');

  const headers: Record<string, string> = { 'Content-Type': 'application/json' };

  if (token) {
    headers.authorization = token;
  }

  const options = {
    url,
    method,
    headers,
    ...rest,
  };

  const result = await baseQuery(options, api, extraOptions);

  const data = result.error?.data;
  const isJwtExpired =
    result.error?.status === 403 &&
    typeof data === 'object' &&
    data !== null &&
    'message' in data &&
    data.message === 'jwt expired';

  if (!isJwtExpired) {
    return result;
  }

  const refreshToken = localStorage.getItem('refreshToken');
  if (!refreshToken) {
    return result;
  }

  const refreshResult = await baseQuery(
    {
      url: '/auth/token',
      method: 'POST',
      body: { token: refreshToken },
    },
    api,
    extraOptions
  );

  if (refreshResult.error) {
    return refreshResult;
  }

  const tokens = refreshResult.data as TRefreshResponse;

  localStorage.setItem('accessToken', tokens.accessToken);
  localStorage.setItem('refreshToken', tokens.refreshToken);

  headers.authorization = tokens.accessToken;
  return await baseQuery(options, api, extraOptions);
};

export const burgerApi = createApi({
  reducerPath: 'burgerApi',
  baseQuery: fetchBaseQueryWrapper,
  endpoints: (builder) => ({
    getIngredients: builder.query<TIngredient[], void>(ingredientsQuery),
    createOrder: builder.mutation<TOrderResponse, { ingredients: string[] }>(
      createOrderQuery
    ),
    register: builder.mutation(registerQuery),
    login: builder.mutation(loginQuery),
    logout: builder.mutation<void, void>(logoutQuery),
    forgotPassword: builder.mutation<TMessageResponse, string>(forgotPassword),
    passwordReset: builder.mutation<
      TMessageResponse,
      { password: string; token: string }
    >(passwordReset),
    getUser: builder.query(getUser),
    patchUser: builder.mutation(patchUser),
  }),
});

export const {
  useGetIngredientsQuery,
  useCreateOrderMutation,
  useRegisterMutation,
  useLoginMutation,
  useLogoutMutation,
  useForgotPasswordMutation,
  usePasswordResetMutation,
  useLazyGetUserQuery,
  usePatchUserMutation,
} = burgerApi;
