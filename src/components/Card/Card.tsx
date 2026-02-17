import { Link } from 'react-router-dom';
import { LazyImage } from '@/components/LazyImage/LazyImage';
import type { IArticle } from '@/models/Article';
import { formatDate } from '@/utils/format';
import styles from '@/components/Card/Card.module.scss';

interface CardProps {
  article: IArticle;
}

export const Card = ({ article }: CardProps) => (
  <article className={`${styles.card} surface`}>
    <LazyImage src={article.imageUrl} alt={article.title} className={styles.image} />
    <div className={styles.body}>
      <p className={styles.date}>{formatDate(article.date)}</p>
      <h3>{article.title}</h3>
      <p className={styles.excerpt}>{article.excerpt}</p>
      <Link to={`/news/${article.slug}`} className={styles.link}>
        Читать статью
      </Link>
    </div>
  </article>
);
