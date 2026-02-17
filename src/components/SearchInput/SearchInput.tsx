import styles from '@/components/SearchInput/SearchInput.module.scss';

interface SearchInputProps {
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

export const SearchInput = ({ value, placeholder = 'Поиск...', onChange }: SearchInputProps) => (
  <label className={styles.root}>
    <span className={styles.label}>Поиск</span>
    <input
      value={value}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
      aria-label={placeholder}
    />
  </label>
);
