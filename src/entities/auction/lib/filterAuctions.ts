import type { AuctionListItem, AuctionListQuery, AuctionListResult } from '@entities/auction/model';

export const filterAuctions = (
  items: AuctionListItem[],
  query: AuctionListQuery,
): AuctionListResult => {
  const filtered = items.filter((item) => {
    if (query.cargoNum && !item.cargoNum.toLowerCase().includes(query.cargoNum.toLowerCase())) {
      return false;
    }
    if (query.status && item.status !== query.status) {
      return false;
    }
    if (query.statuses && query.statuses.length > 0 && !query.statuses.includes(item.status)) {
      return false;
    }
    if (query.aucType && item.aucType !== query.aucType) {
      return false;
    }
    if (query.loadCity && item.loadCity !== query.loadCity) {
      return false;
    }
    if (query.unloadCity && item.unloadCity !== query.unloadCity) {
      return false;
    }
    if (query.loadDateFrom && item.loadDate < query.loadDateFrom) {
      return false;
    }
    if (query.loadDateTo && item.loadDate > query.loadDateTo) {
      return false;
    }
    if (query.isAvailable != null && item.isAvailable !== query.isAvailable) {
      return false;
    }
    if (query.isBidder != null && item.isBidder !== query.isBidder) {
      return false;
    }
    if (query.priceFrom != null && item.currentPrice < query.priceFrom) {
      return false;
    }
    if (query.priceTo != null && item.currentPrice > query.priceTo) {
      return false;
    }
    return true;
  });

  const start = (query.page - 1) * query.pageSize;
  const pageItems = filtered.slice(start, start + query.pageSize);

  return {
    items: pageItems,
    total: filtered.length,
    page: query.page,
    pageSize: query.pageSize,
  };
};
