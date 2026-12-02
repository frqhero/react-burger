import { Button, Input } from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

import { useRegisterMutation } from '@/api/burgerApi';
import { setUser } from '@/services/user/slice';

import styles from '../auth.module.css';

const initialValues = {
  name: '',
  email: '',
  password: '',
};

export const RegisterPage = () => {
  const [values, setValues] = useState(initialValues);
  const [register] = useRegisterMutation();
  const dispatch = useDispatch();

  function handleChange(e) {
    const input = e.target;
    const value = input.value;
    const name = input.name;

    const newValues = {
      ...values,
      [name]: value,
    };

    setValues(newValues);
  }

  const onSubmit = async (e) => {
    e.preventDefault();
    const response = await register(values);

    if (response.data) {
      dispatch(setUser(response.data));
    }
  };

  return (
    <main className={styles.container}>
      <section>
        <form className={styles.form} onSubmit={onSubmit}>
          <h1 className={`${styles.title} text text_type_main-medium`}>Регистрация</h1>
          <Input
            placeholder="Имя"
            type="text"
            name="name"
            value={values.name}
            onChange={handleChange}
          />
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
            name="password"
            value={values.password}
            onChange={handleChange}
          />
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
