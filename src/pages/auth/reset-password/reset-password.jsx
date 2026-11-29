import { Button, Input } from '@krgaa/react-developer-burger-ui-components';
import { Link } from 'react-router-dom';

import styles from '../auth.module.css';

export const ResetPasswordPage = () => {
  return (
    <main className={styles.container}>
      <section>
        <form className={styles.form}>
          <h1 className={`${styles.title} text text_type_main-medium`}>
            Восстановление пароля
          </h1>
          <Input placeholder="Введите новый пароль" type="password" />
          <Input placeholder="Введите код из письма" type="text" />
          <Button extraClass={styles.button}>Сохранить</Button>

          <div className={`${styles.form_switch_container} mt-10`}>
            <div
              className={`${styles.form_switch} text text_type_main-default text_color_inactive`}
            >
              Вспомнили пароль?{' '}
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
