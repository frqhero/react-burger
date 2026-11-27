import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Route, Routes } from 'react-router-dom';

import { useCreateOrderMutation } from '@/api/burgerApi';
import { Home } from '@/pages/home/home';
import { clearConstructor } from '@/services/burgerConstructor/slice';
import {
  clearSelectedIngredient,
  getSelectedIngredient,
  selectIngredient,
} from '@/services/selectedIngredient/slice';
import { AppHeader } from '@components/app-header/app-header';

import IngredientDetails from '../ingredient-details/ingredient-details';
import Modal from '../modal/modal';
import OrderDetails from '../order-details/order-details';

import styles from './app.module.css';

export const App = () => {
  const [createOrder, orderMutation] = useCreateOrderMutation();

  const dispatch = useDispatch();

  const [activeModal, setActiveModal] = useState(null);
  const selectedIngredient = useSelector(getSelectedIngredient);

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

  return (
    <div className={styles.app}>
      <AppHeader />

      <Routes>
        <Route
          path="/"
          element={
            <Home onIngredientClick={openIngredientModal} submitOrder={submitOrder} />
          }
        />
      </Routes>

      {activeModal === 'ingredient' && selectedIngredient && (
        <Modal title="Детали ингредиента" onClose={closeModal}>
          <IngredientDetails ingredient={selectedIngredient} />
        </Modal>
      )}
      {activeModal === 'order' && (
        <Modal onClose={closeModal}>
          <OrderDetails orderMutation={orderMutation} />
        </Modal>
      )}
    </div>
  );
};
