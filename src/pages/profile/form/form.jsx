import { Input } from '@krgaa/react-developer-burger-ui-components';

import styles from '../../auth/auth.module.css';

export const ProfileFormPage = () => {
  return (
    <form className={styles.form}>
      <Input placeholder="Имя" type="text" icon="EditIcon" />
      <Input placeholder="Логин" type="text" icon="EditIcon" />
      <Input placeholder="Пароль" type="password" icon="EditIcon" />
    </form>
  );
};
