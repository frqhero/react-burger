import { Button, Input } from '@krgaa/react-developer-burger-ui-components';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

import { useLoginMutation } from '@/api/burgerApi';
import { useForm } from '@/hooks/useForm';
import { setUser } from '@/services/user/slice';

import type { FormEvent, ReactNode } from 'react';

import styles from '../auth.module.css';

const initialValues = {
  email: '',
  password: '',
};

export const LoginPage = (): ReactNode => {
  const { values, handleChange } = useForm(initialValues);

  const [login] = useLoginMutation();
  const dispatch = useDispatch();

  const onSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const response = await login(values);

    if (response.data) {
      dispatch(setUser(response.data));
    }
  };

  return (
    <main className={styles.container}>
      <section>
        <form className={styles.form} onSubmit={onSubmit}>
          <h1 className={`${styles.title} text text_type_main-medium`}>Вход</h1>
          <Input
            placeholder="E-mail"
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
          />
          <Input
            placeholder="Пароль"
            type="password"
            icon="ShowIcon"
            name="password"
            value={values.password}
            onChange={handleChange}
          />
          <Button extraClass={styles.button} htmlType="submit">
            Войти
          </Button>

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
              <Link to="/forgot-password" className={styles.link}>
                Восстановить пароль
              </Link>
            </div>
          </div>
        </form>
      </section>
    </main>
  );
};
