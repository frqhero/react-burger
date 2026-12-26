export type TIngredient = {
  _id: string;
  name: string;
  type: 'bun' | 'main' | 'sauce';
  proteins: number;
  fat: number;
  carbohydrates: number;
  calories: number;
  price: number;
  image: string;
  image_mobile: string;
  image_large: string;
};

export type TConstructorIngredient = TIngredient & { uniqueId: string };

export type TUser = {
  email: string;
  name: string;
};

export type TAuthResponse = {
  success: boolean;
  accessToken: string;
  refreshToken: string;
  user: TUser;
};

export type TUserResponse = {
  success: boolean;
  user: TUser;
};

export type TRefreshResponse = Omit<TAuthResponse, 'user'>;

export type TOrderResponse = {
  success: boolean;
  name: string;
  order: { number: number };
};

export type TMessageResponse = {
  success: boolean;
  message: string;
};
