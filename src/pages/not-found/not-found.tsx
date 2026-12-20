import { Link } from 'react-router-dom';

import type { ReactNode } from 'react';

export const NotFoundPage = (): ReactNode => {
  return (
    <main className="text text_type_main-default">
      <h1 className="text text_type_main-large">404</h1>
      <p>Страница не найдена</p>
      <Link to="/">На главную</Link>
    </main>
  );
};
