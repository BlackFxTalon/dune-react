import { observer } from 'mobx-react-lite';
import { SEO } from '@/components/SEO/SEO';
import { useStores } from '@/stores/useStores';
import styles from '@/pages/RatingPage/RatingPage.module.scss';

const headers = [
  { key: 'position', label: '#' },
  { key: 'nickname', label: 'Никнейм' },
  { key: 'gamesPlayed', label: 'Игр' },
  { key: 'first', label: '1 место' },
  { key: 'second', label: '2 место' },
  { key: 'third', label: '3 место' },
  { key: 'fourth', label: '4 место' },
  { key: 'winRate', label: 'Винрейт %' },
  { key: 'efficiency', label: 'Коэфф.' },
] as const;

const RatingPage = observer(() => {
  const { ratingStore } = useStores();

  return (
    <section className={`container ${styles.page} page-enter`}>
      <SEO
        title="Рейтинг игроков"
        description="Турнирная таблица игроков Dune Imperium по режимам Империя и Восстание."
        url="/rating"
      />
      <h1 className="section-title">Рейтинг игроков</h1>

      <div className={styles.tabs}>
        <button
          type="button"
          className={ratingStore.selectedMode === 'imperium' ? styles.tabActive : ''}
          onClick={() => ratingStore.setMode('imperium')}
        >
          Империя
        </button>
        <button
          type="button"
          className={ratingStore.selectedMode === 'uprising' ? styles.tabActive : ''}
          onClick={() => ratingStore.setMode('uprising')}
        >
          Восстание
        </button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              {headers.map((header) => (
                <th key={header.key}>
                  <button type="button" onClick={() => ratingStore.setSorting(header.key)}>
                    {header.label}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ratingStore.pagedPlayers.map((player, index) => (
              <tr key={player.id} className={index < 3 ? styles.topRow : ''}>
                <td>{index + 1}</td>
                <td>{player.nickname}</td>
                <td>{player.gamesPlayed}</td>
                <td>{player.places.first}</td>
                <td>{player.places.second}</td>
                <td>{player.places.third}</td>
                <td>{player.places.fourth}</td>
                <td>{player.winRate}</td>
                <td>{player.efficiency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.stats}>
        <div className="surface">Суммарно игр: {ratingStore.stats.totalGames}</div>
        <div className="surface">Среднее игр/игрока: {ratingStore.stats.avgPlayers}</div>
        <div className="surface">Средний винрейт: {ratingStore.stats.avgWinRate}%</div>
      </div>

      {ratingStore.page < ratingStore.totalPages ? (
        <button type="button" className={styles.loadMore} onClick={() => ratingStore.loadMore()}>
          Показать ещё
        </button>
      ) : null}
    </section>
  );
});

export default RatingPage;


