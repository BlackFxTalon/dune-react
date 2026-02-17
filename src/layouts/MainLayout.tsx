import { Outlet, useLocation } from 'react-router-dom';
import { ErrorBoundary } from '@/components/ErrorBoundary/ErrorBoundary';
import { Footer } from '@/components/Footer/Footer';
import { Header } from '@/components/Header/Header';
import styles from '@/layouts/MainLayout.module.scss';

export const MainLayout = () => {
  const { pathname } = useLocation();
  const isHomePage = pathname === '/';

  return (
    <ErrorBoundary>
      <Header />
      <main
        id="main-content"
        className={`${styles.main} ${isHomePage ? styles.mainHome : styles.mainInner}`}
      >
        <Outlet />
      </main>
      <Footer />
    </ErrorBoundary>
  );
};
