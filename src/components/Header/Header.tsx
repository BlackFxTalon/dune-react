import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { Navigation } from '@/components/Header/Navigation';
import { useStores } from '@/stores/useStores';
import styles from '@/components/Header/Header.module.scss';

export const Header = observer(() => {
  const { uiStore } = useStores();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className="container">
        <div className={styles.inner}>
          <Link className={styles.logo} to="/" aria-label="На главную">
            <span>Dune</span> Imperium
          </Link>

          <Navigation
            className={styles.desktopNav}
            onNavigate={() => uiStore.setMobileMenuOpen(false)}
          />

          <button
            type="button"
            className={styles.burger}
            aria-label="Открыть меню"
            aria-expanded={uiStore.isMobileMenuOpen}
            onClick={() => uiStore.setMobileMenuOpen(!uiStore.isMobileMenuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <Navigation
        className={`${styles.mobileNav} ${uiStore.isMobileMenuOpen ? styles.mobileNavOpen : ''}`}
        onNavigate={() => uiStore.setMobileMenuOpen(false)}
        showCloseButton
        onClose={() => uiStore.setMobileMenuOpen(false)}
      />
      {uiStore.isMobileMenuOpen ? (
        <button
          type="button"
          className={styles.backdrop}
          aria-label="Закрыть меню"
          onClick={() => uiStore.setMobileMenuOpen(false)}
        />
      ) : null}
    </header>
  );
});

