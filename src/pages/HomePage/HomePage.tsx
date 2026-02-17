import { Link } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { useMemo } from 'react';
import { Card } from '@/components/Card/Card';
import { LazyImage } from '@/components/LazyImage/LazyImage';
import { SEO } from '@/components/SEO/SEO';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useStores } from '@/stores/useStores';
import styles from '@/pages/HomePage/HomePage.module.scss';

const HomePage = observer(() => {
  const { cardsStore, newsStore, uiStore } = useStores();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const popularCards = useMemo(() => cardsStore.cards.slice(0, 4), [cardsStore.cards]);
  const latestNews = useMemo(() => newsStore.articles.slice(0, 3), [newsStore.articles]);

  return (
    <div className={`${styles.page} page-enter`}>
      <SEO
        title="Главная"
        description="Фан-сайт Dune Imperium: каталог карт, лидеры, рейтинги и новости сообщества."
        url="/"
      />

      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <p className={styles.subtitle}>Фан-сайт настольной игры Dune Imperium</p>
          <h1>Дюна: Империя</h1>
          <p className={styles.heroText}>
            Карты, лидеры, статистика игроков и новости сообщества в едином интерфейсе.
          </p>
          <Link className={styles.cta} to="/cards">
            Смотреть карты
          </Link>
        </div>
      </section>

      <section className="container">
        <div className={styles.sectionHead}>
          <h2 className="section-title">Последние новости</h2>
          <Link to="/news" className={styles.moreLink}>
            Все новости
          </Link>
        </div>
        <div className={styles.newsGrid}>
          {latestNews.map((article) => (
            <Card key={article.id} article={article} />
          ))}
        </div>
      </section>

      <section ref={ref} className={`container ${styles.popular} ${isVisible ? styles.visible : ''}`}>
        <h2 className="section-title">Популярные карты</h2>
        <div className={styles.popularGrid}>
          {popularCards.map((card, index) => (
            <button
              key={card.id}
              type="button"
              className={styles.popularCard}
              style={{ animationDelay: `${index * 0.06}s` }}
              onClick={() => uiStore.openImageModal(card.imageUrl, card.name)}
            >
              <LazyImage src={card.imageUrl} alt={card.name} />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
});

export default HomePage;

