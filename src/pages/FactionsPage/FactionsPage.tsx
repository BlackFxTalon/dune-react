import { useEffect, useRef, type CSSProperties } from 'react';
import { observer } from 'mobx-react-lite';
import { SEO } from '@/components/SEO/SEO';
import { useStores } from '@/stores/useStores';
import styles from '@/pages/FactionsPage/FactionsPage.module.scss';

const FactionsPage = observer(() => {
  const { factionsStore, uiStore } = useStores();
  const bodyRefs = useRef(new Map<number, HTMLDivElement>());

  useEffect(() => {
    const supportsDiscreteDisplay =
      typeof CSS !== 'undefined' && CSS.supports('transition-behavior: allow-discrete');
    document.documentElement.classList.toggle('no-discrete-display', !supportsDiscreteDisplay);

    if (supportsDiscreteDisplay) {
      return;
    }

    bodyRefs.current.forEach((element) => {
      element.style.setProperty('--body-open-height', `${element.scrollHeight}px`);
    });
  }, [factionsStore.expandedFactionId]);

  const setBodyRef =
    (id: number) =>
    (node: HTMLDivElement | null): void => {
      if (!node) {
        bodyRefs.current.delete(id);
        return;
      }

      bodyRefs.current.set(id, node);
      node.style.setProperty('--body-open-height', `${node.scrollHeight}px`);
    };

  return (
    <section className={`container ${styles.page} page-enter`}>
      <SEO
        title="Фракции"
        description="Основные фракции Dune Imperium, связанные лидеры и ключевые карты."
        url="/factions"
      />
      <h1 className="section-title">Фракции и дома</h1>

      <div className={styles.grid}>
        {factionsStore.factions.map((faction) => {
          const expanded = factionsStore.expandedFactionId === faction.id;

          return (
            <article
              key={faction.id}
              className={`surface ${styles.card} ${expanded ? styles.expanded : ''}`}
              style={{ '--faction-color': faction.color } as CSSProperties}
            >
              <button
                type="button"
                className={styles.head}
                onClick={() => factionsStore.toggleExpanded(faction.id)}
              >
                <img src={faction.iconUrl} alt={faction.name} />
                <div>
                  <h2>{faction.name}</h2>
                  <p>{faction.description}</p>
                </div>
              </button>

              <div className={styles.body} ref={setBodyRef(faction.id)}>
                <h3>Лидеры</h3>
                <div className={styles.chips}>
                  {faction.leaders.map((leader) => (
                    <button
                      type="button"
                      key={leader.id}
                      onClick={() => uiStore.openImageModal(leader.imageUrl, leader.name)}
                    >
                      {leader.name}
                    </button>
                  ))}
                </div>

                <h3>Связанные карты</h3>
                <div className={styles.cards}>
                  {faction.relatedCards.map((card) => (
                    <button
                      type="button"
                      key={card.id}
                      onClick={() => uiStore.openImageModal(card.imageUrl, card.name)}
                    >
                      <img src={card.imageUrl} alt={card.name} />
                    </button>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
});

export default FactionsPage;

