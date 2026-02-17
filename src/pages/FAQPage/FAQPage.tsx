import { useMemo, useState, type ReactNode } from 'react';
import { Helmet } from '@vuer-ai/react-helmet-async';
import faqData from '@/data/faq.json';
import type { IFaqItem } from '@/models/Faq';
import { SearchInput } from '@/components/SearchInput/SearchInput';
import { SEO } from '@/components/SEO/SEO';
import { useDebounce } from '@/hooks/useDebounce';
import styles from '@/pages/FAQPage/FAQPage.module.scss';

const FAQPage = () => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300).trim().toLowerCase();
  const items = faqData as IFaqItem[];

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        if (!debouncedQuery) {
          return true;
        }

        return (
          item.question.toLowerCase().includes(debouncedQuery) ||
          item.answer.toLowerCase().includes(debouncedQuery)
        );
      }),
    [items, debouncedQuery],
  );

  const rules = filtered.filter((item) => item.category !== 'errata');
  const errata = filtered.filter((item) => item.category === 'errata');

  const highlightText = (text: string): ReactNode => {
    if (!debouncedQuery) {
      return text;
    }

    const terms = Array.from(
      new Set(
        debouncedQuery
          .split(/\s+/)
          .map((term) => term.trim())
          .filter(Boolean),
      ),
    );

    if (terms.length === 0) {
      return text;
    }

    const escapedTerms = terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escapedTerms.join('|')})`, 'gi');
    const segments = text.split(regex);

    return segments.map((segment, index) =>
      terms.some((term) => segment.toLowerCase() === term.toLowerCase()) ? (
        <mark key={`${segment}-${index}`} className={styles.highlight}>
          {segment}
        </mark>
      ) : (
        <span key={`${segment}-${index}`}>{segment}</span>
      ),
    );
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: rules.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const renderList = (list: IFaqItem[]) =>
    list.map((item) => (
      <details key={item.id} className={`surface ${styles.item}`}>
        <summary className={styles.question}>{highlightText(item.question)}</summary>
        <div className={styles.answer}>
          <p>{highlightText(item.answer)}</p>
        </div>
      </details>
    ));

  return (
    <section className={`container ${styles.page} page-enter`}>
      <SEO
        title="FAQ"
        description="Часто задаваемые вопросы, разъяснения правил и эррата по Dune Imperium."
        url="/faq"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <h1 className="section-title">FAQ</h1>
      <SearchInput
        value={query}
        placeholder="Найти вопрос или ответ"
        onChange={(value) => setQuery(value)}
      />

      <div className={styles.list}>
        {renderList(rules)}
      </div>

      <h2 className={styles.errataTitle}>Эррата</h2>
      <div className={styles.list}>
        {renderList(errata)}
      </div>
    </section>
  );
};

export default FAQPage;
