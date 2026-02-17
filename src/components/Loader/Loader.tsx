import styles from '@/components/Loader/Loader.module.scss';

interface LoaderProps {
  label?: string;
}

export const Loader = ({ label = 'Загрузка...' }: LoaderProps) => (
  <div className={styles.loader} role="status" aria-live="polite">
    <span className={styles.spinner} />
    <span>{label}</span>
  </div>
);
