/** UI-модели (camelCase). Источник правды enum’ов — OpenAPI. */

export type AuctionType = 'Request' | 'Up' | 'Down' | 'FixPrice' | 'Unknown';

export type AuctionStatus =
  | 'Planning'
  | 'Auction'
  | 'DeterminateWinner'
  | 'WaitDeal'
  | 'InProgress'
  | 'Finished'
  | 'Stopped'
  | 'Canceled'
  | 'Unknown';

export type TradingStatus =
  | 'NotParticipating'
  | 'Leading'
  | 'Losing'
  | 'OnPending'
  | 'Confirmed'
  | 'ChoosingWinner'
  | 'Winner'
  | 'Accepted'
  | 'Unknown';

export type BidMeasurementType = 'PerRoute' | 'PerKm' | 'Unknown';

export type RouteOperationType = 'Loading' | 'Unloading' | 'Unknown';

/** Числовые коды `AuctionListRequest.statuses` (1–8 по описанию enum в OpenAPI). */
export const AUCTION_STATUS_CODE: Record<Exclude<AuctionStatus, 'Unknown'>, number> = {
  Planning: 1,
  Auction: 2,
  DeterminateWinner: 3,
  WaitDeal: 4,
  InProgress: 5,
  Finished: 6,
  Stopped: 7,
  Canceled: 8,
};

export const auctionStatusFromCode = (code: number): AuctionStatus | undefined => {
  const entry = Object.entries(AUCTION_STATUS_CODE).find(([, value]) => value === code);
  return entry ? (entry[0] as AuctionStatus) : undefined;
};

export type MoneyPair = {
  withVat: number | null;
  noVat: number | null;
};

export type AuctionListItem = {
  /** Path-параметр: `main.order_uid`. */
  uuid: string;
  id: number;
  cargoNum: string;
  aucType: AuctionType;
  status: AuctionStatus;
  tradingStatus: TradingStatus;
  loadCity: string;
  unloadCity: string;
  loadDate: string | null;
  unloadDate: string | null;
  cargoName: string;
  cargoWeightTons: number | null;
  cargoVolumeM3: number | null;
  bodyType: string | null;
  currentPrice: number | null;
  currentPriceNoVat: number | null;
  pricePerKm: number | null;
  hasMyBet: boolean;
  myLastBet: number | null;
  isAvailable: boolean;
  isBidder: boolean;
  canSetBet: boolean;
};

export type AuctionRoutePoint = {
  rowNum: number;
  opType: RouteOperationType;
  city: string;
  address: string | null;
  dateFrom: string | null;
  dateTo: string | null;
  contactName: string | null;
  contactPhone: string | null;
};

export type AuctionDetail = AuctionListItem & {
  organizerName: string;
  contacts: Array<{ name: string | null; phone: string | null; email: string | null }>;
  points: AuctionRoutePoint[];
  vehicleRequirements: string;
  paymentTerms: string;
  startPrice: MoneyPair;
  availablePrice: MoneyPair;
  minPrice: MoneyPair;
  maxPrice: MoneyPair;
  betStep: MoneyPair;
  myBetPrice: number | null;
  myBetPriceWithVat: number | null;
  hideBetsHistory: boolean;
  hidePointsAddressAndContacts: boolean;
  noViewCargoPrice: boolean;
  bidMeasurementType: BidMeasurementType | null;
};

export type AuctionListQuery = {
  cargoNum?: string;
  status?: AuctionStatus;
  statuses?: AuctionStatus[];
  aucType?: AuctionType;
  loadCity?: string;
  unloadCity?: string;
  loadDateFrom?: string;
  loadDateTo?: string;
  isAvailable?: boolean;
  isBidder?: boolean;
  priceFrom?: number;
  priceTo?: number;
  page: number;
  pageSize: number;
};

export type AuctionListResult = {
  items: AuctionListItem[];
  total: number;
  page: number;
  pageSize: number;
};
