import { Button, Input } from '@krgaa/react-developer-burger-ui-components';
import { Link, useNavigate } from 'react-router-dom';

import { useForgotPasswordMutation } from '@/api/burgerApi';
import { useForm } from '@/hooks/useForm';

import type { FormEvent, ReactNode } from 'react';

import styles from '../auth.module.css';

export const ForgotPasswordPage = (): ReactNode => {
  const { values, handleChange } = useForm({ email: '' });
  const [forgotPassword] = useForgotPasswordMutation();
  const navigate = useNavigate();

  const onSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const response = await forgotPassword(values.email);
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
            value={values.email}
            onChange={handleChange}
            name="email"
          />
          <Button extraClass={styles.button} htmlType="submit">
            Восстановить
          </Button>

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
