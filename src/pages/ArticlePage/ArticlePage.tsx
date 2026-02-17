import { Link, useParams } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import { SEO } from '@/components/SEO/SEO';
import { useStores } from '@/stores/useStores';
import { formatDate } from '@/utils/format';
import styles from '@/pages/ArticlePage/ArticlePage.module.scss';

const renderMarkdownLike = (content: string) => {
  return content.split('\n').map((line, index) => {
    if (line.startsWith('### ')) {
      return <h2 key={index}>{line.replace('### ', '')}</h2>;
    }

    if (line.startsWith('- ')) {
      return <li key={index}>{line.replace('- ', '')}</li>;
    }

    if (!line.trim()) {
      return null;
    }

    return <p key={index}>{line}</p>;
  });
};

const ArticlePage = observer(() => {
  const { slug } = useParams();
  const { newsStore } = useStores();

  if (!slug) {
    return null;
  }

  const article = newsStore.findBySlug(slug);

  if (!article) {
    return (
      <section className={`container ${styles.page} page-enter`}>
        <h1 className="section-title">Статья не найдена</h1>
        <Link to="/news">Вернуться к новостям</Link>
      </section>
    );
  }

  const related = newsStore.getRelatedArticles(slug);

  return (
    <article className={`container ${styles.page} page-enter`}>
      <SEO title={article.title} description={article.excerpt} url={`/news/${article.slug}`} />
      <img className={styles.banner} src={article.imageUrl} alt={article.title} />
      <h1 className="section-title">{article.title}</h1>
      <p className={styles.meta}>
        {formatDate(article.date)} · {article.author}
      </p>

      <div className={styles.content}>{renderMarkdownLike(article.content)}</div>

      <section>
        <h2 className={styles.relatedTitle}>Похожие статьи</h2>
        <div className={styles.relatedGrid}>
          {related.map((item) => (
            <Link key={item.id} to={`/news/${item.slug}`} className={`surface ${styles.relatedCard}`}>
              <img src={item.imageUrl} alt={item.title} />
              <span>{item.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
});

export default ArticlePage;


