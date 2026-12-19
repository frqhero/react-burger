import { useEffect, useState, type ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';

import { useCreateOrderMutation } from '@/api/burgerApi';
import { ForgotPasswordPage } from '@/pages/auth/forgot-password/forgot-password';
import { LoginPage } from '@/pages/auth/login/login';
import { RegisterPage } from '@/pages/auth/register/register';
import { ResetPasswordPage } from '@/pages/auth/reset-password/reset-password';
import { FeedPage } from '@/pages/feed/feed';
import { Home } from '@/pages/home/home';
import { IngredientModal } from '@/pages/ingredient-modal/ingredient-modal';
import { Ingredient } from '@/pages/ingredient/ingredient';
import { NotFoundPage } from '@/pages/not-found/not-found';
import { ProfileFormPage } from '@/pages/profile/form/form';
import { ProfileOrderPage } from '@/pages/profile/order/order';
import { ProfilePage } from '@/pages/profile/profile/profile';
import { clearConstructor } from '@/services/burgerConstructor/slice';
import {
  clearSelectedIngredient,
  selectIngredient,
} from '@/services/selectedIngredient/slice';
import { useAppDispatch } from '@/services/store';
import { checkUserAuth } from '@/services/user/actions';
import { selectUser } from '@/services/user/slice';
import { AppHeader } from '@components/app-header/app-header';

import Modal from '../modal/modal';
import OrderDetails from '../order-details/order-details';
import { ProtectedRoute } from '../protected-route/protected-route';

import type { TIngredient } from '@/types';

import styles from './app.module.css';

export const App = (): ReactNode => {
  const [createOrder, orderMutation] = useCreateOrderMutation();

  const dispatch = useAppDispatch();

  const [activeModal, setActiveModal] = useState<'order' | 'ingredient' | null>(null);

  const user = useSelector(selectUser);
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(checkUserAuth());
  }, [dispatch]);

  function closeModal(): void {
    dispatch(clearSelectedIngredient());
    if (activeModal === 'order') {
      dispatch(clearConstructor());
    }
    setActiveModal(null);
  }

  function openIngredientModal(ingredient: TIngredient): void {
    dispatch(selectIngredient(ingredient));
    setActiveModal('ingredient');
  }

  function submitOrder(bun: TIngredient, ingredients: TIngredient[]): void {
    if (!user) {
      navigate('/login');
      return;
    }

    setActiveModal('order');

    const ingredientIds = ingredients.map((ingredient) => ingredient._id);
    const payload = {
      ingredients: [bun._id, ...ingredientIds, bun._id],
    };
    createOrder(payload);
  }

  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;

  return (
    <div className={styles.app}>
      <AppHeader />

      <Routes location={backgroundLocation || location}>
        <Route
          path="/"
          element={
            <Home onIngredientClick={openIngredientModal} submitOrder={submitOrder} />
          }
        />
        <Route path="/ingredients/:id" element={<Ingredient />} />
        <Route
          path="/register"
          element={<ProtectedRoute onlyUnAuth component={<RegisterPage />} />}
        />
        <Route
          path="/login"
          element={<ProtectedRoute onlyUnAuth component={<LoginPage />} />}
        />
        <Route
          path="/forgot-password"
          element={<ProtectedRoute onlyUnAuth component={<ForgotPasswordPage />} />}
        />
        <Route
          path="/reset-password"
          element={<ProtectedRoute onlyUnAuth component={<ResetPasswordPage />} />}
        />
        <Route path="/profile" element={<ProtectedRoute component={<ProfilePage />} />}>
          <Route index element={<ProfileFormPage />} />
          <Route path="orders" element={<ProfileOrderPage />} />
        </Route>
        <Route path="/feed" element={<FeedPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      {backgroundLocation && (
        <Routes>
          <Route path="/ingredients/:id" element={<IngredientModal />} />
        </Routes>
      )}

      {activeModal === 'order' && (
        <Modal onClose={closeModal}>
          <OrderDetails orderMutation={orderMutation} />
        </Modal>
      )}
    </div>
  );
};
