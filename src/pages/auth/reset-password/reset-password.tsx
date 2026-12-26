import { Button, Input } from '@krgaa/react-developer-burger-ui-components';
import { Link, Navigate, useNavigate } from 'react-router-dom';

import { usePasswordResetMutation } from '@/api/burgerApi';
import { useForm } from '@/hooks/useForm';

import type { FormEvent, ReactNode } from 'react';

import styles from '../auth.module.css';

const initialValues = {
  password: '',
  token: '',
};

export const ResetPasswordPage = (): ReactNode => {
  const { values, handleChange } = useForm(initialValues);
  const [passwordReset] = usePasswordResetMutation();
  const navigate = useNavigate();

  if (localStorage.getItem('passwordResetAllowed') !== 'true') {
    return <Navigate to="/forgot-password" replace />;
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const response = await passwordReset(values);
    if (response.data?.success) {
      localStorage.removeItem('passwordResetAllowed');
      navigate('/login');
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
            placeholder="Введите новый пароль"
            type="password"
            value={values.password}
            onChange={handleChange}
            name="password"
          />
          <Input
            placeholder="Введите код из письма"
            type="text"
            value={values.token}
            onChange={handleChange}
            name="token"
          />
          <Button extraClass={styles.button} htmlType="submit">
            Сохранить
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
