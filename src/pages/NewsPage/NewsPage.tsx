import { observer } from 'mobx-react-lite';
import { Card } from '@/components/Card/Card';
import { SEO } from '@/components/SEO/SEO';
import { useStores } from '@/stores/useStores';
import styles from '@/pages/NewsPage/NewsPage.module.scss';

const NewsPage = observer(() => {
  const { newsStore } = useStores();

  return (
    <section className={`container ${styles.page} page-enter`}>
      <SEO
        title="Новости"
        description="Новости и статьи фан-сообщества Dune Imperium, обновления сетов и аналитика меты."
        url="/news"
      />
      <h1 className="section-title">Новости</h1>

      <div className={styles.filters}>
        <button
          type="button"
          className={newsStore.selectedCategory === 'all' ? styles.active : ''}
          onClick={() => newsStore.setCategory('all')}
        >
          Все
        </button>
        <button
          type="button"
          className={newsStore.selectedCategory === 'news' ? styles.active : ''}
          onClick={() => newsStore.setCategory('news')}
        >
          Новости
        </button>
        <button
          type="button"
          className={newsStore.selectedCategory === 'article' ? styles.active : ''}
          onClick={() => newsStore.setCategory('article')}
        >
          Статьи
        </button>
      </div>

      <div className={styles.grid}>
        {newsStore.pagedArticles.map((article) => (
          <Card key={article.id} article={article} />
        ))}
      </div>

      <div className={styles.pagination}>
        {Array.from({ length: newsStore.totalPages }, (_, index) => index + 1).map((page) => (
          <button
            key={page}
            type="button"
            className={newsStore.page === page ? styles.activePage : ''}
            onClick={() => newsStore.setPage(page)}
          >
            {page}
          </button>
        ))}
      </div>
    </section>
  );
});

export default NewsPage;


