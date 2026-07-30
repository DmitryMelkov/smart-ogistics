import {
  mapAuctionDetail,
  mapBetItem,
  mapListItem,
  toApiListRequest,
} from '@entities/auction/lib/mappers';
import type { AuctionListQuery, AuctionListResult } from '@entities/auction/model';
import type { BetsResult } from '@entities/bet/model';
import { apiRequest } from '@shared/api/http';
import type {
  ApiAuctionListResponse,
  ApiAuctionShowResponse,
  ApiBetListResponse,
} from '@shared/api/types/auctions';

export const auctionKeys = {
  all: ['auctions'] as const,
  list: (query: AuctionListQuery) => [...auctionKeys.all, 'list', query] as const,
  detail: (auctionUuid: string) => [...auctionKeys.all, 'detail', auctionUuid] as const,
  bets: (auctionUuid: string, all?: boolean) =>
    [...auctionKeys.all, 'bets', auctionUuid, all ?? false] as const,
};

export const fetchAuctionList = async (query: AuctionListQuery): Promise<AuctionListResult> => {
  const response = await apiRequest<ApiAuctionListResponse>('/auctions/list', {
    method: 'POST',
    json: toApiListRequest(query),
  });

  return {
    items: response.data.map(mapListItem),
    total: response.meta.total,
    page: response.meta.current_page,
    pageSize: response.meta.per_page,
  };
};

export const fetchAuctionDetail = async (auctionUuid: string) => {
  const response = await apiRequest<ApiAuctionShowResponse>(`/auctions/${auctionUuid}`);
  return mapAuctionDetail(response);
};

export const fetchAuctionBets = async (
  auctionUuid: string,
  options?: { all?: boolean },
): Promise<BetsResult> => {
  const all = options?.all ?? false;
  const search = all ? '?all=true' : '';
  const betsResponse = await apiRequest<ApiBetListResponse>(
    `/auctions/${auctionUuid}/bets${search}`,
  );

  const items = betsResponse.bets.map((bet) => mapBetItem(bet, auctionUuid));
  return {
    items,
    participantsCount: new Set(items.map((bet) => bet.organizationId)).size,
    // OpenAPI BetListResponse не содержит hide_bets_history — флаг берём из detail в UI.
    hideBetsHistory: false,
  };
};

export const placeAuctionBet = async (auctionUuid: string, price: number) => {
  await apiRequest<Record<string, never>>(`/auctions/${auctionUuid}/bets`, {
    method: 'POST',
    json: { price },
  });
};
