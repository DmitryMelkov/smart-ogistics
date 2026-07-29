/**
 * Черновые модели по ТЗ. После получения openapi.auctions.v0.json —
 * заменить на контракт схемы (сохранив UI-мапперы при необходимости).
 */

export type AuctionType = 'Request' | 'Up' | 'Down' | 'FixPrice';

export type AuctionStatus = 'draft' | 'active' | 'finished' | 'cancelled' | 'waiting';

export type TradingStatus = 'none' | 'leading' | 'losing' | 'winner' | 'outbid' | 'participating';

export type AuctionListItem = {
  uuid: string;
  cargoNum: string;
  aucType: AuctionType;
  status: AuctionStatus;
  tradingStatus: TradingStatus;
  loadCity: string;
  unloadCity: string;
  loadDate: string;
  unloadDate: string;
  cargoName: string;
  cargoWeightTons: number;
  cargoVolumeM3: number;
  bodyType: string;
  currentPrice: number;
  pricePerKm: number;
  betStep: number;
  hasMyBet: boolean;
  isAvailable: boolean;
  isBidder: boolean;
};

export type AuctionPoint = {
  id: string;
  type: 'load' | 'unload' | 'pass';
  city: string;
  address: string | null;
  dateFrom: string | null;
  dateTo: string | null;
};

export type AuctionDetail = AuctionListItem & {
  organizerName: string;
  contactName: string | null;
  contactPhone: string | null;
  points: AuctionPoint[];
  vehicleRequirements: string;
  paymentTerms: string;
  availablePrice: number | null;
  minPrice: number | null;
  maxPrice: number | null;
  myBetPrice: number | null;
  canSetBet: boolean;
  hideBetsHistory: boolean;
  hidePointsAddressAndContacts: boolean;
  noViewCargoPrice: boolean;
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
