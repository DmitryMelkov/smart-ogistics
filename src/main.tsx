import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from '@app/App.component';
import { startMockWorker } from '@shared/api/msw/browser';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root not found');
}

const renderApp = () => {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
};

if (import.meta.env.DEV) {
  void startMockWorker().then(renderApp);
} else {
  renderApp();
}
