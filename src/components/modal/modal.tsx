import { CloseIcon } from '@krgaa/react-developer-burger-ui-components';
import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

import ModalOverlay from '../modal-overlay/modal-overlay';

import styles from './modal.module.css';

const modalRoot = document.getElementById('react-modals');

type Props = {
  title?: string;
  onClose: () => void;
  children: ReactNode;
};

export default function Modal({ title, onClose, children }: Props): ReactNode {
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent): void {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', closeOnEscape);

    return (): void => {
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [onClose]);

  if (!modalRoot) {
    return null;
  }

  return createPortal(
    <>
      <ModalOverlay onClick={onClose} />
      <div className={`${styles.modal} pt-10 pl-10 pr-10 pb-15`}>
        <button
          type="button"
          aria-label="Закрыть"
          className={styles.icon}
          onClick={onClose}
        >
          <CloseIcon type="primary" />
        </button>
        {title && (
          <h2 className={`${styles.heading} text text_type_main-large`}>{title}</h2>
        )}
        {children}
      </div>
    </>,
    modalRoot
  );
}
