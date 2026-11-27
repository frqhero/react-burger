import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Route, Routes, useLocation } from 'react-router-dom';

import { useCreateOrderMutation } from '@/api/burgerApi';
import { Home } from '@/pages/home/home';
import { IngredientModal } from '@/pages/ingredient-modal/ingredient-modal';
import { Ingredient } from '@/pages/ingredient/ingredient';
import { clearConstructor } from '@/services/burgerConstructor/slice';
import {
  clearSelectedIngredient,
  selectIngredient,
} from '@/services/selectedIngredient/slice';
import { AppHeader } from '@components/app-header/app-header';

import Modal from '../modal/modal';
import OrderDetails from '../order-details/order-details';

import styles from './app.module.css';

export const App = () => {
  const [createOrder, orderMutation] = useCreateOrderMutation();

  const dispatch = useDispatch();

  const [activeModal, setActiveModal] = useState(null);

  function closeModal() {
    dispatch(clearSelectedIngredient());
    if (activeModal === 'order') {
      dispatch(clearConstructor());
    }
    setActiveModal(null);
  }

  function openIngredientModal(ingredient) {
    dispatch(selectIngredient(ingredient));
    setActiveModal('ingredient');
  }

  function submitOrder(bun, ingredients) {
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
