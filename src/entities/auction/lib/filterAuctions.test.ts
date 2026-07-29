import { describe, expect, it } from 'vitest';

import { filterAuctions } from '@entities/auction/lib/filterAuctions';
import type { AuctionListItem } from '@entities/auction/model';

const sample: AuctionListItem[] = [
  {
    uuid: '1',
    cargoNum: 'CRG-1',
    aucType: 'Down',
    status: 'active',
    tradingStatus: 'none',
    loadCity: 'Москва',
    unloadCity: 'Казань',
    loadDate: '2026-08-01',
    unloadDate: '2026-08-02',
    cargoName: 'Груз',
    cargoWeightTons: 1,
    cargoVolumeM3: 1,
    bodyType: 'тент',
    currentPrice: 10000,
    pricePerKm: 10,
    betStep: 100,
    hasMyBet: false,
    isAvailable: true,
    isBidder: false,
  },
];

describe('filterAuctions', () => {
  it('filters by city and paginates', () => {
    const result = filterAuctions(sample, {
      loadCity: 'Москва',
      page: 1,
      pageSize: 10,
    });
    expect(result.total).toBe(1);
    expect(result.items).toHaveLength(1);
  });

  it('returns empty when filter mismatches', () => {
    const result = filterAuctions(sample, {
      loadCity: 'Сочи',
      page: 1,
      pageSize: 10,
    });
    expect(result.total).toBe(0);
  });
});
