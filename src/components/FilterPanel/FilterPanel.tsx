import { observer } from 'mobx-react-lite';
import {
  CELL_TYPES,
  FACTION_TYPES,
  PROPERTY_TYPES,
  SET_TYPES,
} from '@/models/enums';
import { useStores } from '@/stores/useStores';
import styles from '@/components/FilterPanel/FilterPanel.module.scss';

export const FilterPanel = observer(() => {
  const { cardsStore, uiStore } = useStores();

  return (
    <aside
      className={`${styles.panel} ${uiStore.isFiltersSidebarOpen ? styles.open : ''}`}
      aria-label="Панель фильтров карт"
    >
      <div className={styles.block}>
        <h3>Сеты</h3>
        <div className={styles.tags}>
          {SET_TYPES.map((setType) => (
            <button
              key={setType}
              type="button"
              className={cardsStore.selectedSets.includes(setType) ? styles.tagActive : styles.tag}
              onClick={() => cardsStore.setFilter('set', setType)}
            >
              {setType}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.block}>
        <h3>Фракции</h3>
        <div className={styles.tags}>
          {FACTION_TYPES.map((faction) => (
            <button
              key={faction}
              type="button"
              className={
                cardsStore.selectedFactions.includes(faction) ? styles.tagActive : styles.tag
              }
              onClick={() => cardsStore.setFilter('faction', faction)}
            >
              {faction}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.block}>
        <h3>Ячейки</h3>
        <div className={styles.tags}>
          {CELL_TYPES.map((cell) => (
            <button
              key={cell}
              type="button"
              className={cardsStore.selectedCells.includes(cell) ? styles.tagActive : styles.tag}
              onClick={() => cardsStore.setFilter('cell', cell)}
            >
              {cell}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.block}>
        <h3>Свойства</h3>
        <div className={styles.checks}>
          {PROPERTY_TYPES.map((property) => (
            <label key={property}>
              <input
                type="checkbox"
                checked={cardsStore.selectedProperties.includes(property)}
                onChange={() => cardsStore.setFilter('property', property)}
              />
              <span>{property}</span>
            </label>
          ))}
        </div>
      </div>

      <div className={styles.block}>
        <h3>Сортировка</h3>
        <div className={styles.sorts}>
          <button
            type="button"
            className={cardsStore.sortField === 'name' ? styles.tagActive : styles.tag}
            onClick={() => cardsStore.setSorting('name', cardsStore.sortDirection === 'asc' ? 'desc' : 'asc')}
          >
            Название {cardsStore.sortField === 'name' ? `(${cardsStore.sortDirection})` : ''}
          </button>
          <button
            type="button"
            className={cardsStore.sortField === 'cost' ? styles.tagActive : styles.tag}
            onClick={() => cardsStore.setSorting('cost', cardsStore.sortDirection === 'asc' ? 'desc' : 'asc')}
          >
            Стоимость {cardsStore.sortField === 'cost' ? `(${cardsStore.sortDirection})` : ''}
          </button>
        </div>
      </div>

      <button type="button" className={styles.reset} onClick={() => cardsStore.resetFilters()}>
        Сбросить фильтры
      </button>
    </aside>
  );
});


