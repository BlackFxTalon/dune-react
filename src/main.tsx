import React from 'react';
import ReactDOM from 'react-dom/client';
import { HelmetProvider } from '@vuer-ai/react-helmet-async';
import { BrowserRouter } from 'react-router-dom';
import { App } from '@/app/App';
import { RootStoreProvider } from '@/stores/StoreContext';
import '@/styles/index.scss';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HelmetProvider>
      <RootStoreProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </RootStoreProvider>
    </HelmetProvider>
  </React.StrictMode>,
);

