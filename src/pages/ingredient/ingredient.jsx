import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useParams } from 'react-router-dom';

import { useGetIngredientsQuery } from '@/api/burgerApi';
import IngredientDetails from '@/components/ingredient-details/ingredient-details';

import styles from './ingredient.module.css';

export const Ingredient = () => {
  const { data: ingredients, isLoading } = useGetIngredientsQuery();

  const { id } = useParams();

  if (isLoading) {
    return (
      <div className={styles.container}>
        <h1 className={`${styles.title} text text_type_main-large`}>
          Детали ингредиента
        </h1>
        <Preloader />
      </div>
    );
  }

  const ingredient = ingredients.find((ingredient) => ingredient._id === id);

  return (
    <div className={styles.container}>
      <h1 className={`${styles.title} text text_type_main-large`}>Детали ингредиента</h1>
      <IngredientDetails ingredient={ingredient} />
    </div>
  );
};
