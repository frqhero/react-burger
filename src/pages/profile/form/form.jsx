import { Button, Input } from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { usePatchUserMutation } from '@/api/burgerApi';
import { selectUser, setUser } from '@/services/user/slice';

import styles from '../../auth/auth.module.css';
import formStyles from './form.module.css';

export const ProfileFormPage = () => {
  const user = useSelector(selectUser);
  const [values, setValues] = useState({ ...user, password: '' });
  const [patchUser] = usePatchUserMutation();
  const dispatch = useDispatch();

  const isChanged =
    values.name !== user.name || values.email !== user.email || values.password !== '';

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

  function onCancel() {
    setValues({ ...user, password: '' });
  }

  async function onSubmit(e) {
    e.preventDefault();
    const response = await patchUser(values);
    if (response.data) {
      setValues({ ...response.data, password: '' });
      dispatch(setUser(response.data));
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <Input
        placeholder="Имя"
        type="text"
        icon="EditIcon"
        value={values.name}
        name="name"
        onChange={handleChange}
      />
      <Input
        placeholder="Логин"
        type="text"
        icon="EditIcon"
        value={values.email}
        name="email"
        onChange={handleChange}
      />
      <Input
        placeholder="Пароль"
        type="password"
        icon="EditIcon"
        value={values.password}
        name="password"
        onChange={handleChange}
      />
      {isChanged && (
        <div className={formStyles.actions}>
          <Button htmlType="button" type="secondary" size="medium" onClick={onCancel}>
            Отмена
          </Button>
          <Button htmlType="submit" type="primary" size="medium">
            Сохранить
          </Button>
        </div>
      )}
    </form>
  );
};
