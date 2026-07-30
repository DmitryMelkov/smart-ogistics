import { setupWorker } from 'msw/browser';

import { auctionHandlers } from '@shared/api/msw/handlers';

export const worker = setupWorker(...auctionHandlers);

export const startMockWorker = async () => {
  await worker.start({
    onUnhandledRequest: 'bypass',
    quiet: true,
  });
};
