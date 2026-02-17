import { observer } from 'mobx-react-lite';
import { FACTION_TYPES } from '@/models/enums';
import { SEO } from '@/components/SEO/SEO';
import { useStores } from '@/stores/useStores';
import styles from '@/pages/LeadersPage/LeadersPage.module.scss';

const LeadersPage = observer(() => {
  const { leadersStore, uiStore } = useStores();

  return (
    <section className={`container ${styles.page} page-enter`}>
      <SEO
        title="Лидеры"
        description="Список лидеров Dune Imperium с фильтрацией по фракциям и описанием способностей."
        url="/leaders"
      />
      <h1 className="section-title">Лидеры</h1>

      <div className={styles.filters}>
        {FACTION_TYPES.map((faction) => (
          <button
            key={faction}
            type="button"
            className={leadersStore.selectedFactions.includes(faction) ? styles.active : ''}
            onClick={() => leadersStore.toggleFaction(faction)}
          >
            {faction}
          </button>
        ))}
        <button type="button" onClick={() => leadersStore.resetFilters()}>
          Сбросить
        </button>
      </div>

      <div className={styles.grid}>
        {leadersStore.filteredLeaders.map((leader, index) => (
          <article
            key={leader.id}
            className={`surface ${styles.card}`}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <img src={leader.imageUrl} alt={leader.name} />
            <div>
              <h2>{leader.name}</h2>
              <p className={styles.faction}>{leader.faction}</p>
              <p>{leader.ability}</p>
              <button
                type="button"
                className={styles.more}
                onClick={() => uiStore.openImageModal(leader.imageUrl, leader.name)}
              >
                Подробно
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
});

export default LeadersPage;


