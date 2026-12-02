import { Button, Input } from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useForgotPasswordMutation } from '@/api/burgerApi';

import styles from '../auth.module.css';

export const ForgotPasswordPage = () => {
  const [forgotPassword] = useForgotPasswordMutation();
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const onChange = (e) => {
    setEmail(e.target.value);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const response = await forgotPassword(email);
    if (response.data?.success) {
      localStorage.setItem('passwordResetAllowed', 'true');
      navigate('/reset-password');
    }
  };

  return (
    <main className={styles.container}>
      <section>
        <form className={styles.form} onSubmit={onSubmit}>
          <h1 className={`${styles.title} text text_type_main-medium`}>
            Восстановление пароля
          </h1>
          <Input
            placeholder="Укажите e-mail"
            type="email"
            value={email}
            onChange={onChange}
          />
          <Button extraClass={styles.button}>Восстановить</Button>

          <div className={`${styles.form_switch_container} mt-10`}>
            <div
              className={`${styles.form_switch} text text_type_main-default text_color_inactive`}
            >
              Вспомнили пароль?{' '}
              <Link to="/register" className={styles.link}>
                Войти
              </Link>
            </div>
          </div>
        </form>
      </section>
    </main>
  );
};
