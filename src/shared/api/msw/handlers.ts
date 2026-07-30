import { http, HttpResponse, delay } from 'msw';

import { auctionsStore } from '@shared/api/msw/store';
import type { ApiAuctionListRequest, ApiSetBetRequest } from '@shared/api/types/auctions';

const problem = (status: number, title: string, detail?: string) =>
  HttpResponse.json(
    {
      title,
      status,
      detail,
    },
    { status },
  );

export const auctionHandlers = [
  http.post('/api/v1/auctions/list', async ({ request }) => {
    await delay(250);
    const body = (await request.json().catch(() => ({}))) as ApiAuctionListRequest;
    return HttpResponse.json(auctionsStore.list(body ?? {}));
  }),

  http.get('/api/v1/auctions/:auctionUuid', async ({ params }) => {
    await delay(200);
    const auctionUuid = String(params.auctionUuid);
    const detail = auctionsStore.get(auctionUuid);
    if (!detail) {
      return problem(404, 'Not Found', 'Auction not found');
    }
    return HttpResponse.json(detail);
  }),

  http.get('/api/v1/auctions/:auctionUuid/bets', async ({ params, request }) => {
    await delay(200);
    const auctionUuid = String(params.auctionUuid);
    const url = new URL(request.url);
    const allParam = url.searchParams.get('all');
    const all =
      allParam == null ? undefined : allParam === 'true' || allParam === '1' ? true : false;

    const result = auctionsStore.listBets(auctionUuid, all);
    if (!result) {
      return problem(404, 'Not Found', 'Auction not found');
    }
    return HttpResponse.json(result);
  }),

  http.post('/api/v1/auctions/:auctionUuid/bets', async ({ params, request }) => {
    await delay(350);
    const auctionUuid = String(params.auctionUuid);
    const body = (await request.json()) as ApiSetBetRequest;

    if (body == null || typeof body.price !== 'number') {
      return problem(422, 'Validation Failed', 'price is required');
    }

    const result = auctionsStore.setBet(auctionUuid, body.price);
    if (!result.ok) {
      return problem(result.status, result.title, result.detail);
    }

    // OpenAPI: 200 без схемы тела — возвращаем пустой объект.
    return HttpResponse.json(result.body);
  }),
];
