import type { ReactNode } from 'react';

import styles from './modal-overlay.module.css';

type Props = {
  onClick: () => void;
};

function ModalOverlay({ onClick }: Props): ReactNode {
  return <div className={styles.overlay} onClick={onClick}></div>;
}

export default ModalOverlay;
