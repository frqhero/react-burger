import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

import { useGetIngredientsQuery } from '@/api/burgerApi';
import { BurgerConstructor } from '@components/burger-constructor/burger-constructor';
import { BurgerIngredients } from '@components/burger-ingredients/burger-ingredients';

import type { ComponentProps, ReactNode } from 'react';

import styles from './home.module.css';

type Props = {
  onIngredientClick: ComponentProps<typeof BurgerIngredients>['onIngredientClick'];
  submitOrder: ComponentProps<typeof BurgerConstructor>['submitOrder'];
};

export const Home = ({ onIngredientClick, submitOrder }: Props): ReactNode => {
  const ingredientsQuery = useGetIngredientsQuery();

  return (
    <>
      <h1 className={`${styles.title} text text_type_main-large mt-10 mb-5 pl-5`}>
        Соберите бургер
      </h1>
      <main className={`${styles.main} pl-5 pr-5`}>
        {ingredientsQuery.isLoading ? (
          <Preloader />
        ) : ingredientsQuery.error ? (
          <p>Не удалось загрузить ингредиенты.</p>
        ) : (
          <DndProvider backend={HTML5Backend}>
            <BurgerIngredients onIngredientClick={onIngredientClick} />
            <BurgerConstructor submitOrder={submitOrder} />
          </DndProvider>
        )}
      </main>
    </>
  );
};
