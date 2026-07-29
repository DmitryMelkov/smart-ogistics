import { describe, expect, it } from 'vitest';

import {
  parseAuctionListSearch,
  toAuctionListQuery,
} from '@features/auction-filters/model/searchParamsSchema';

describe('parseAuctionListSearch', () => {
  it('applies safe defaults for empty input', () => {
    expect(parseAuctionListSearch({})).toEqual({
      page: 1,
      page_size: 10,
    });
  });

  it('parses known filters and ignores invalid values', () => {
    const parsed = parseAuctionListSearch({
      cargo_num: ' CRG-1 ',
      status: 'active',
      statuses: 'active,finished',
      auc_type: 'Down',
      is_available: 'true',
      price_from: '1000',
      page: '2',
      page_size: '999',
      unknown: 'x',
    });

    expect(parsed.cargo_num).toBe('CRG-1');
    expect(parsed.status).toBe('active');
    expect(parsed.statuses).toEqual(['active', 'finished']);
    expect(parsed.auc_type).toBe('Down');
    expect(parsed.is_available).toBe(true);
    expect(parsed.price_from).toBe(1000);
    expect(parsed.page).toBe(2);
    expect(parsed.page_size).toBe(50);
  });

  it('ignores invalid enum values with safe fallbacks', () => {
    const parsed = parseAuctionListSearch({ status: 'not-a-status', page: 'abc' });
    expect(parsed.page).toBe(1);
    expect(parsed.status).toBeUndefined();
  });
});

describe('toAuctionListQuery', () => {
  it('maps snake_case search params to camelCase query', () => {
    expect(
      toAuctionListQuery({
        cargo_num: 'A',
        load_city: 'Москва',
        page: 1,
        page_size: 10,
      }),
    ).toMatchObject({
      cargoNum: 'A',
      loadCity: 'Москва',
      page: 1,
      pageSize: 10,
    });
  });
});
