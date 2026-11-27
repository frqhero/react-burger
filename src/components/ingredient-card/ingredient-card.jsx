import { Counter, CurrencyIcon } from '@krgaa/react-developer-burger-ui-components';
import { useDrag } from 'react-dnd';
import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';

import { getConstructorCounts } from '@/services/burgerConstructor/slice';

import styles from './ingredient-card.module.css';

function IngredientCard({ item, onClick }) {
  const { name, price, image } = item;

  const [, dragRef] = useDrag({
    type: 'ingredient',
    item: item,
  });

  const constructorCounts = useSelector(getConstructorCounts);
  const count = constructorCounts[item._id] ?? 0;

  const location = useLocation();

  return (
    <Link
      className={styles.link}
      to={`/ingredients/${item._id}`}
      state={{ backgroundLocation: location }}
    >
      <div className={styles.card} onClick={onClick} ref={dragRef}>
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
