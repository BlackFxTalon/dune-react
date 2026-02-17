import { NavLink } from 'react-router-dom';
import styles from '@/components/Header/Header.module.scss';

interface NavigationProps {
  className?: string;
  onNavigate?: () => void;
  showCloseButton?: boolean;
  onClose?: () => void;
}

const links = [
  { to: '/cards', label: 'Карты' },
  { to: '/leaders', label: 'Лидеры' },
  { to: '/sets', label: 'Сеты' },
  { to: '/factions', label: 'Фракции' },
  { to: '/rating', label: 'Рейтинг' },
  { to: '/news', label: 'Новости' },
  { to: '/faq', label: 'FAQ' },
];

export const Navigation = ({
  className,
  onNavigate,
  showCloseButton = false,
  onClose,
}: NavigationProps) => (
  <nav className={className} aria-label="Основная навигация">
    {showCloseButton ? (
      <button
        type="button"
        className={styles.mobileClose}
        aria-label="Закрыть меню"
        onClick={onClose}
      >
        Закрыть
      </button>
    ) : null}
    <ul className={styles.navList}>
      {links.map((link) => (
        <li key={link.to}>
          <NavLink
            to={link.to}
            onClick={onNavigate}
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
          >
            {link.label}
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
);
