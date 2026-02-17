import { Link } from 'react-router-dom';
import { CircleDollarSign, MessagesSquare, Send } from 'lucide-react';
import styles from '@/components/Footer/Footer.module.scss';

const links = [
  { to: '/cards', label: 'Карты' },
  { to: '/leaders', label: 'Лидеры' },
  { to: '/sets', label: 'Сеты' },
  { to: '/factions', label: 'Фракции' },
  { to: '/rating', label: 'Рейтинг' },
  { to: '/news', label: 'Новости' },
  { to: '/faq', label: 'FAQ' },
];

export const Footer = () => (
  <footer className={styles.footer}>
    <div className={`container ${styles.inner}`}>
      <div>
        <h3 className={styles.logo}>Dune Imperium Fan</h3>
        <p className={styles.description}>
          Сообщество игроков, аналитика колод и актуальные новости по Dune Imperium.
        </p>
      </div>

      <nav aria-label="Навигация футера">
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.to}>
              <Link to={link.to}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        <div className={styles.socials}>
          <a href="#" aria-label="Telegram">
            <Send size={16} aria-hidden />
            <span>Telegram</span>
          </a>
          <a href="#" aria-label="Boosty">
            <CircleDollarSign size={16} aria-hidden />
            <span>Boosty</span>
          </a>
          <a href="#" aria-label="VK">
            <MessagesSquare size={16} aria-hidden />
            <span>VK</span>
          </a>
        </div>
        <p className={styles.copy}>(c) 2025 Dune Imperium Fan Project</p>
        <p className={styles.disclaimer}>Фан-проект. Не аффилирован с Dire Wolf Digital.</p>
      </div>
    </div>
  </footer>
);
