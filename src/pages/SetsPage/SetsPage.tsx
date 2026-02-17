import { observer } from 'mobx-react-lite';
import { SEO } from '@/components/SEO/SEO';
import { useStores } from '@/stores/useStores';
import styles from '@/pages/SetsPage/SetsPage.module.scss';

const SetsPage = observer(() => {
  const { setsStore, uiStore } = useStores();
  const current = setsStore.currentSet;

  return (
    <section className={`container ${styles.page} page-enter`}>
      <SEO
        title="Сеты"
        description="Официальные и фанатские сеты Dune Imperium с составом карт и описанием."
        url="/sets"
      />
      <h1 className="section-title">Сеты и дополнения</h1>

      <div className={styles.topPanel}>
        {setsStore.sets.map((setItem) => (
          <button
            key={setItem.id}
            type="button"
            className={setItem.name === setsStore.selectedSet ? styles.activeSet : styles.setThumb}
            onClick={() => setsStore.setSelectedSet(setItem.name)}
          >
            <img src={setItem.coverImageUrl} alt={setItem.name} />
            <span>{setItem.name}</span>
          </button>
        ))}
      </div>

      {current ? (
        <div className={styles.details}>
          <aside className={`surface ${styles.left}`}>
            <img src={current.leaderImageUrl} alt={current.name} />
            <h2>{current.name}</h2>
            <p>{current.description}</p>
            <p>Год: {current.releaseYear}</p>
            <p>Карт: {current.cardCount}</p>
          </aside>

          <div className={styles.cardsGrid}>
            {current.cards.map((card, index) => (
              <button
                key={card.id}
                type="button"
                className={styles.card}
                style={{ animationDelay: `${index * 0.03}s` }}
                onClick={() => uiStore.openImageModal(card.imageUrl, card.name)}
              >
                <img src={card.imageUrl} alt={card.name} />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
});

export default SetsPage;


