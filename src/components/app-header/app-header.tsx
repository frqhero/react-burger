import {
  BurgerIcon,
  ListIcon,
  ProfileIcon,
  Logo,
} from '@krgaa/react-developer-burger-ui-components';
import { Link, NavLink, useLocation } from 'react-router-dom';

import type { ReactNode } from 'react';

import styles from './app-header.module.css';

export const AppHeader = (): ReactNode => {
  const { pathname } = useLocation();

  const linkClass = (active: boolean): string =>
    `${styles.link} ${active ? styles.link_active : ''}`;

  return (
    <header className={styles.header}>
      <nav className={`${styles.menu} p-4`}>
        <div className={styles.menu_part_left}>
          {/* Тут должны быть ссылки, а не например кнопки или абзацы */}
          <NavLink
            to="/"
            className={({ isActive }) =>
              linkClass(isActive || pathname.startsWith('/ingredients/'))
            }
          >
            {({ isActive }) => (
              <>
                <BurgerIcon
                  type={
                    isActive || pathname.startsWith('/ingredients/')
                      ? 'primary'
                      : 'secondary'
                  }
                />
                <p className="text text_type_main-default ml-2">Конструктор</p>
              </>
            )}
          </NavLink>

          <NavLink
            to="/feed"
            className={({ isActive }) => `${linkClass(isActive)} ml-10`}
          >
            {({ isActive }) => (
              <>
                <ListIcon type={isActive ? 'primary' : 'secondary'} />
                <p className="text text_type_main-default ml-2">Лента заказов</p>
              </>
            )}
          </NavLink>
        </div>
        <div className={styles.logo}>
          <Link to="/">
            <Logo />
          </Link>
        </div>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `${linkClass(isActive)} ${styles.link_position_last}`
          }
        >
          {({ isActive }) => (
            <>
              <ProfileIcon type={isActive ? 'primary' : 'secondary'} />
              <p className="text text_type_main-default ml-2">Личный кабинет</p>
            </>
          )}
        </NavLink>
      </nav>
    </header>
  );
};
