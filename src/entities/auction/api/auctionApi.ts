import { filterAuctions } from '@entities/auction/lib/filterAuctions';
import type { AuctionListQuery } from '@entities/auction/model';
import { mockDb } from '@shared/api/mockDb';

export const auctionKeys = {
  all: ['auctions'] as const,
  list: (query: AuctionListQuery) => [...auctionKeys.all, 'list', query] as const,
  detail: (auctionUuid: string) => [...auctionKeys.all, 'detail', auctionUuid] as const,
  bets: (auctionUuid: string) => [...auctionKeys.all, 'bets', auctionUuid] as const,
};

export const fetchAuctionList = async (query: AuctionListQuery) => {
  const items = await mockDb.listAuctions();
  return filterAuctions(items, query);
};

export const fetchAuctionDetail = async (auctionUuid: string) => {
  return mockDb.getAuction(auctionUuid);
};

export const fetchAuctionBets = async (auctionUuid: string) => {
  return mockDb.getBets(auctionUuid);
};

export const placeAuctionBet = async (auctionUuid: string, price: number) => {
  return mockDb.placeBet(auctionUuid, price);
};
