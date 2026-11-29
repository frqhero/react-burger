import { Button, Input } from '@krgaa/react-developer-burger-ui-components';
import { Link } from 'react-router-dom';

import styles from '../auth.module.css';

export const RegisterPage = () => {
  return (
    <main className={styles.container}>
      <section>
        <form className={styles.form}>
          <h1 className={`${styles.title} text text_type_main-medium`}>Регистрация</h1>
          <Input placeholder="Имя" type="text" />
          <Input placeholder="E-mail" type="email" />
          <Input placeholder="Пароль" type="password" />
          <Button extraClass={styles.button}>Зарегистрироваться</Button>
          <div className={`${styles.form_switch_container} mt-10`}>
            <div
              className={`${styles.form_switch} text text_type_main-default text_color_inactive`}
            >
              Уже есть аккаунт?{' '}
              <Link to="/login" className={styles.link}>
                Войти
              </Link>
            </div>
          </div>
        </form>
      </section>
    </main>
  );
};
