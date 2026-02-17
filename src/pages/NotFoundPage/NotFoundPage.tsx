import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO/SEO';
import styles from '@/pages/NotFoundPage/NotFoundPage.module.scss';

const NotFoundPage = () => (
  <section className={`container ${styles.page} page-enter`}>
    <SEO
      title="404"
      description="Страница не найдена. Эта территория Арракиса ещё не исследована."
      url="/404"
    />

    <div className={`surface ${styles.card}`}>
      <img
        src="https://placehold.co/640x360/2a1d0a/f4cf8b?text=Sandworm"
        alt="Песчаный червь"
      />
      <h1>Эта территория ещё не исследована...</h1>
      <Link to="/" className={styles.link}>
        Вернуться на главную
      </Link>
    </div>
  </section>
);

export default NotFoundPage;
