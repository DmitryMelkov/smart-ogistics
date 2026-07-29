import { setupWorker } from 'msw/browser';

/**
 * MSW инфраструктура готова. Worker подключается в main.tsx,
 * когда появятся handlers по OpenAPI (сейчас не стартуем — пустой worker
 * даёт шум в консоли на document/navigation requests).
 */
export const worker = setupWorker();

export const startMockWorker = async () => {
  if (!import.meta.env.DEV) {
    return;
  }

  await worker.start({
    onUnhandledRequest: 'bypass',
    quiet: true,
  });
};
