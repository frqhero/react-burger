import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useNavigate, useParams } from 'react-router-dom';

import { useGetIngredientsQuery } from '@/api/burgerApi';
import IngredientDetails from '@components/ingredient-details/ingredient-details';
import Modal from '@components/modal/modal';

export const IngredientModal = () => {
  const navigate = useNavigate();
  const onClose = () => navigate(-1);

  const { data: ingredients, isLoading } = useGetIngredientsQuery();

  const { id } = useParams();

  if (isLoading) {
    return (
      <Modal title="Детали ингредиента" onClose={onClose}>
        <Preloader />
      </Modal>
    );
  }

  const ingredient = ingredients.find((ingredient) => ingredient._id === id);

  return (
    <Modal title="Детали ингредиента" onClose={onClose}>
      <IngredientDetails ingredient={ingredient} />
    </Modal>
  );
};
