import { useDispatch } from 'react-redux';
import { NavLink, Outlet } from 'react-router-dom';

import { useLogoutMutation } from '@/api/burgerApi';
import { setUser } from '@/services/user/slice';

import type { ReactNode } from 'react';

import styles from './profile.module.css';

export const ProfilePage = (): ReactNode => {
  const [logout] = useLogoutMutation();
  const dispatch = useDispatch();

  const onClick = async (): Promise<void> => {
    const rtkResult = await logout();
    if (!rtkResult.error) {
      dispatch(setUser(null));
    }
  };

  return (
    <main className={`${styles.container} mt-30`}>
      <nav className={`${styles.navigation} mr-15`}>
        <ul className={`${styles.list} text text_type_main-medium`}>
          <li>
            <NavLink
              to="/profile"
              end
              className={({ isActive }) =>
                `${styles.link} ${isActive ? 'text_color_primary' : 'text_color_inactive'}`
              }
            >
              Профиль
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/profile/orders"
              className={({ isActive }) =>
                `${styles.link} ${isActive ? 'text_color_primary' : 'text_color_inactive'}`
              }
            >
              История заказов
            </NavLink>
          </li>
          <li className="text_color_inactive">
            <button className={styles.logout} onClick={onClick}>
              Выход
            </button>
          </li>
        </ul>
        <p className="text text_type_main-default text_color_inactive mt-20">
          В этом разделе вы можете изменить свои персональные данные
        </p>
      </nav>
      <Outlet />
    </main>
  );
};
