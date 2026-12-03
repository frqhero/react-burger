import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { API_URL } from '@/utils/constants';

const baseUrl = API_URL + '/api';

const ingredientsQuery = {
  query: () => {
    return {
      url: '/ingredients',
    };
  },
  transformResponse: (response) => response.data,
};

const createOrderQuery = {
  query: (orderData) => ({
    url: '/orders',
    method: 'POST',
    body: orderData,
  }),
};

const registerQuery = {
  query: (values) => ({
    url: '/auth/register',
    method: 'POST',
    body: values,
  }),
  transformResponse: (response) => {
    localStorage.setItem('accessToken', response.accessToken);
    localStorage.setItem('refreshToken', response.refreshToken);
    return response.user;
  },
};

const loginQuery = {
  query: (values) => ({
    url: '/auth/login',
    method: 'POST',
    body: values,
  }),
  transformResponse: (response) => {
    localStorage.setItem('accessToken', response.accessToken);
    localStorage.setItem('refreshToken', response.refreshToken);
    return response.user;
  },
};

const logoutQuery = {
  query: () => ({
    url: '/auth/logout',
    method: 'POST',
    body: { token: localStorage.getItem('refreshToken') },
  }),
  transformResponse: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },
};

const forgotPassword = {
  query: (email) => ({
    url: '/password-reset',
    method: 'POST',
    body: { email },
  }),
};

const passwordReset = {
  query: (values) => ({
    url: '/password-reset/reset',
    method: 'POST',
    body: values,
  }),
};

const getUser = {
  query: () => ({
    url: '/auth/user',
    method: 'GET',
  }),
  transformResponse: (response) => {
    return response.user;
  },
};

const patchUser = {
  query: (values) => ({
    url: '/auth/user',
    method: 'PATCH',
    body: values,
  }),
  transformResponse: (response) => {
    return response.user;
  },
};

const baseQuery = fetchBaseQuery({ baseUrl });

const fetchBaseQueryWrapper = async (args, api, extraOptions) => {
  const { url, method = 'GET', ...rest } = args;
  const token = localStorage.getItem('accessToken');

  const headers = {
    'Content-Type': 'application/json',
  };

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

  const error = result.error;
  if (!(error?.status === 403 && error?.data?.message === 'jwt expired')) {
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

  localStorage.setItem('accessToken', refreshResult.data.accessToken);
  localStorage.setItem('refreshToken', refreshResult.data.refreshToken);

  options.headers.authorization = refreshResult.data.accessToken;
  return await baseQuery(options, api, extraOptions);
};

export const burgerApi = createApi({
  reducerPath: 'burgerApi',
  baseQuery: fetchBaseQueryWrapper,
  endpoints: (builder) => ({
    getIngredients: builder.query(ingredientsQuery),
    createOrder: builder.mutation(createOrderQuery),
    register: builder.mutation(registerQuery),
    login: builder.mutation(loginQuery),
    logout: builder.mutation(logoutQuery),
    forgotPassword: builder.mutation(forgotPassword),
    passwordReset: builder.mutation(passwordReset),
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
