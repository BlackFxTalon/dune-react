import { observer } from 'mobx-react-lite';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import { FilterPanel } from '@/components/FilterPanel/FilterPanel';
import { LazyImage } from '@/components/LazyImage/LazyImage';
import { SearchInput } from '@/components/SearchInput/SearchInput';
import { SEO } from '@/components/SEO/SEO';
import { useStores } from '@/stores/useStores';
import styles from '@/pages/CardsPage/CardsPage.module.scss';

const GRID_GAP_PX = 13;

const CardsPage = observer(() => {
  const { cardsStore, uiStore } = useStores();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isHydrated, setIsHydrated] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200,
  );
  const [gridWidth, setGridWidth] = useState(0);
  const [scrollMargin, setScrollMargin] = useState(0);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    cardsStore.hydrateFromSearchParams(searchParams);
    setIsHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const syncHash = useMemo(
    () =>
      [
        cardsStore.selectedSets.join('|'),
        cardsStore.selectedFactions.join('|'),
        cardsStore.selectedCells.join('|'),
        cardsStore.selectedProperties.join('|'),
        cardsStore.searchQuery,
        cardsStore.sortField,
        cardsStore.sortDirection,
      ].join('~'),
    [
      cardsStore.searchQuery,
      cardsStore.selectedCells,
      cardsStore.selectedFactions,
      cardsStore.selectedProperties,
      cardsStore.selectedSets,
      cardsStore.sortDirection,
      cardsStore.sortField,
    ],
  );

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    setSearchParams(cardsStore.searchParams, { replace: true });
  }, [isHydrated, setSearchParams, cardsStore, syncHash]);

  const filteredCards = cardsStore.filteredCards;

  useEffect(() => {
    const updateViewportWidth = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', updateViewportWidth);
    return () => window.removeEventListener('resize', updateViewportWidth);
  }, []);

  useEffect(() => {
    if (!gridRef.current) {
      return;
    }

    const updateMeasurements = () => {
      if (!gridRef.current) {
        return;
      }

      const rect = gridRef.current.getBoundingClientRect();
      setGridWidth(rect.width);
      setScrollMargin(rect.top + window.scrollY);
    };

    updateMeasurements();

    const observer = new ResizeObserver(updateMeasurements);
    observer.observe(gridRef.current);
    window.addEventListener('resize', updateMeasurements);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateMeasurements);
    };
  }, [filteredCards.length]);

  const columns = viewportWidth >= 1200 ? 5 : viewportWidth >= 768 ? 3 : 2;
  const rowsCount = Math.ceil(filteredCards.length / columns);
  const cardWidth =
    gridWidth > 0 ? (gridWidth - GRID_GAP_PX * (columns - 1)) / columns : 216;
  const estimatedRowHeight = cardWidth * (300 / 216) + 86;

  const rowVirtualizer = useWindowVirtualizer({
    count: rowsCount,
    estimateSize: () => estimatedRowHeight,
    overscan: 4,
    scrollMargin,
  });

  return (
    <section className={`container ${styles.page} page-enter`}>
      <SEO
        title="Каталог карт"
        description="Полный каталог карт Dune Imperium с фильтрами по сетам, фракциям, ячейкам и свойствам."
        url="/cards"
      />
      <header className={styles.header}>
        <h1 className="section-title">Каталог карт</h1>
        <button
          type="button"
          className={styles.filtersButton}
          onClick={() => uiStore.setFiltersSidebarOpen(!uiStore.isFiltersSidebarOpen)}
          aria-expanded={uiStore.isFiltersSidebarOpen}
        >
          Фильтры
        </button>
      </header>

      <div className={styles.layout}>
        <FilterPanel />

        <div>
          <SearchInput
            value={cardsStore.searchQuery}
            placeholder="Поиск по названию карты"
            onChange={(value) => cardsStore.setSearchQuery(value)}
          />

          <p className={styles.resultCount}>Найдено карт: {filteredCards.length}</p>

          {filteredCards.length > 0 ? (
            <div ref={gridRef} className={styles.virtualGrid} style={{ height: rowVirtualizer.getTotalSize() }}>
              {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                const startIndex = virtualRow.index * columns;
                const rowCards = filteredCards.slice(startIndex, startIndex + columns);

                return (
                  <div
                    key={virtualRow.key}
                    ref={rowVirtualizer.measureElement}
                    data-index={virtualRow.index}
                    className={styles.virtualRow}
                    style={{
                      transform: `translateY(${virtualRow.start - rowVirtualizer.options.scrollMargin}px)`,
                      gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                    }}
                  >
                    {rowCards.map((card) => (
                      <button
                        type="button"
                        key={card.id}
                        className={`${styles.card} ${styles.cardVisible}`}
                        onClick={() => uiStore.openImageModal(card.imageUrl, card.name)}
                      >
                        <LazyImage src={card.imageUrl} alt={card.name} className={styles.cardImage} />
                        <span className={styles.cardName}>{card.name}</span>
                        <span className={styles.cardMeta}>Стоимость: {card.cost}</span>
                      </button>
                    ))}
                  </div>
                );
              })}
            </div>
          ) : null}

          {filteredCards.length === 0 ? (
            <div className={`surface ${styles.empty}`}>
              По выбранным фильтрам ничего не найдено. Попробуйте сбросить фильтры.
            </div>
          ) : null}
        </div>
      </div>

      {uiStore.isFiltersSidebarOpen ? (
        <button
          type="button"
          className={styles.backdrop}
          aria-label="Закрыть фильтры"
          onClick={() => uiStore.setFiltersSidebarOpen(false)}
        />
      ) : null}
    </section>
  );
});

export default CardsPage;
