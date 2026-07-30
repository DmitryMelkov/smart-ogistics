import { describe, expect, it } from 'vitest';

import { toApiListRequest } from '@entities/auction/lib/mappers';
import { filterAuctionList } from '@shared/api/msw/store';

describe('filterAuctionList (MSW)', () => {
  it('filters by city and paginates', () => {
    const result = filterAuctionList({ load_city: 'Москва', page: 1, per_page: 10 });
    expect(result.total).toBeGreaterThan(0);
    expect(result.data.every((item) => item.route.load.city === 'Москва')).toBe(true);
  });

  it('returns empty when filter mismatches', () => {
    const result = filterAuctionList({ load_city: 'Сочи', page: 1, per_page: 10 });
    expect(result.total).toBe(0);
  });

  it('filters by auction status code (statuses)', () => {
    const result = filterAuctionList({ statuses: [2], page: 1, per_page: 50 });
    expect(result.data.every((item) => item.trading.status === 'Auction')).toBe(true);
  });
});

describe('toApiListRequest', () => {
  it('maps TZ filters to OpenAPI request fields', () => {
    expect(
      toApiListRequest({
        cargoNum: 'CRG',
        status: 'Auction',
        aucType: 'Down',
        page: 2,
        pageSize: 10,
        priceFrom: 1000,
      }),
    ).toMatchObject({
      cargo_num: 'CRG',
      statuses: [2],
      auc_type: ['Down'],
      page: 2,
      per_page: 10,
      current_price_from: 1000,
    });
  });
});
