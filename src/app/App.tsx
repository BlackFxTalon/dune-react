import { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { observer } from 'mobx-react-lite';
import {
  ArticlePage,
  CardsPage,
  FAQPage,
  FactionsPage,
  HomePage,
  LeadersPage,
  NewsPage,
  NotFoundPage,
  RatingPage,
  SetsPage,
} from '@/app/router';
import styles from '@/app/App.module.scss';
import { Loader } from '@/components/Loader/Loader';
import { Modal } from '@/components/Modal/Modal';
import { MainLayout } from '@/layouts/MainLayout';
import { useStores } from '@/stores/useStores';

export const App = observer(() => {
  const { uiStore } = useStores();

  return (
    <>
      <a className="skip-link" href="#main-content">
        К основному контенту
      </a>
      <div className={styles.app}>
        <Suspense fallback={<Loader label="Загружаем страницы Арракиса..." />}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/cards" element={<CardsPage />} />
              <Route path="/leaders" element={<LeadersPage />} />
              <Route path="/sets" element={<SetsPage />} />
              <Route path="/rating" element={<RatingPage />} />
              <Route path="/factions" element={<FactionsPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/news/:slug" element={<ArticlePage />} />
              <Route path="/home" element={<Navigate to="/" replace />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </div>
      <Modal
        isOpen={Boolean(uiStore.activeImage)}
        title="Просмотр изображения"
        onClose={() => uiStore.closeImageModal()}
      >
        {uiStore.activeImage ? (
          <img src={uiStore.activeImage.src} alt={uiStore.activeImage.alt} />
        ) : null}
      </Modal>
    </>
  );
});


