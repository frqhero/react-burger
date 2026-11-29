import { Button, Input } from '@krgaa/react-developer-burger-ui-components';
import { Link } from 'react-router-dom';

import styles from '../auth.module.css';

export const LoginPage = () => {
  return (
    <main className={styles.container}>
      <section>
        <form className={styles.form}>
          <h1 className={`${styles.title} text text_type_main-medium`}>Вход</h1>
          <Input placeholder="E-mail" type="email" />
          <Input placeholder="Пароль" type="password" icon="ShowIcon" />
          <Button extraClass={styles.button}>Войти</Button>

          <div className={`${styles.form_switch_container} mt-10`}>
            <div
              className={`${styles.form_switch} text text_type_main-default text_color_inactive`}
            >
              Вы — новый пользователь?{' '}
              <Link to="/register" className={styles.link}>
                Зарегистрироваться
              </Link>
            </div>
            <div
              className={`${styles.form_switch} text text_type_main-default text_color_inactive`}
            >
              Забыли пароль?{' '}
              <Link to="/login" className={styles.link}>
                Восстановить пароль
              </Link>
            </div>
          </div>
        </form>
      </section>
    </main>
  );
};
