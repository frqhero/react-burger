import { Counter, CurrencyIcon } from '@krgaa/react-developer-burger-ui-components';
import { useRef, type ReactNode } from 'react';
import { useDrag } from 'react-dnd';
import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';

import { getConstructorCounts } from '@/services/burgerConstructor/slice';

import type { TIngredient } from '@/types';

import styles from './ingredient-card.module.css';

type Props = {
  item: TIngredient;
  onClick: () => void;
};

function IngredientCard({ item, onClick }: Props): ReactNode {
  const { name, price, image } = item;

  const cardRef = useRef<HTMLDivElement>(null);

  const [, dragRef] = useDrag({
    type: 'ingredient',
    item: item,
  });

  dragRef(cardRef);

  const constructorCounts = useSelector(getConstructorCounts);
  const count = constructorCounts[item._id] ?? 0;

  const location = useLocation();

  return (
    <Link
      className={styles.link}
      to={`/ingredients/${item._id}`}
      state={{ backgroundLocation: location }}
    >
      <div className={styles.card} onClick={onClick} ref={cardRef}>
        {count > 0 && <Counter count={count} size="default" />}
        <img src={image} />
        <div className={`${styles.price} mt-2 mb-2`}>
          <p className="text text_type_digits-default">{price}</p>
          <CurrencyIcon type="primary" />
        </div>
        <p className={`${styles['tall-text']} text text_type_main-default`}>{name}</p>
      </div>
    </Link>
  );
}

export default IngredientCard;
