import type {
  AuctionDetail,
  AuctionListItem,
  AuctionListQuery,
  MoneyPair,
} from '@entities/auction/model';
import { AUCTION_STATUS_CODE } from '@entities/auction/model';
import type { Bet } from '@entities/bet/model';
import { CURRENT_ORGANIZATION_ID } from '@shared/config';
import type {
  ApiAuctionListItem,
  ApiAuctionListRequest,
  ApiAuctionShowResponse,
  ApiBetItem,
} from '@shared/api/types/auctions';

const moneyPair = (
  withVat: number | null | undefined,
  noVat: number | null | undefined,
): MoneyPair => ({
  withVat: withVat ?? null,
  noVat: noVat ?? null,
});

export const mapListItem = (item: ApiAuctionListItem): AuctionListItem => ({
  uuid: item.main.order_uid,
  id: item.main.id,
  cargoNum: item.main.cargo_num,
  aucType: item.main.auc_type,
  status: item.trading.status,
  tradingStatus: item.trading.status_mobile,
  loadCity: item.route.load.city,
  unloadCity: item.route.unload.city,
  loadDate: item.route.load.date,
  unloadDate: item.route.unload.date,
  cargoName: item.cargo.name,
  cargoWeightTons: item.cargo.weight,
  cargoVolumeM3: item.cargo.volume,
  bodyType: item.cargo.body_type,
  currentPrice: item.trading.price?.current ?? null,
  currentPriceNoVat: item.trading.price?.current_no_vat ?? null,
  pricePerKm: item.main.price_per_km,
  hasMyBet: item.trading.your?.bet ?? false,
  myLastBet: item.trading.your?.last_bet ?? null,
  isAvailable: item.trading.is_available,
  isBidder: item.trading.is_bidder,
  canSetBet: item.trading.can_set_bet,
});

export const mapAuctionDetail = (dto: ApiAuctionShowResponse): AuctionDetail => {
  const load = dto.routes.find((point) => point.op_type === 'Loading');
  const unload = dto.routes.find((point) => point.op_type === 'Unloading');
  const car = dto.cargo.car;

  return {
    uuid: dto.main.order_uid,
    id: dto.main.id,
    cargoNum: dto.main.cargo_num,
    aucType: dto.main.auc_type,
    status: dto.trading.status,
    tradingStatus: dto.trading.status_mobile,
    loadCity: load?.location.city_name ?? '',
    unloadCity: unload?.location.city_name ?? '',
    loadDate: load?.start_date ?? null,
    unloadDate: unload?.start_date ?? null,
    cargoName: load?.cargo?.name ?? unload?.cargo?.name ?? 'Груз',
    cargoWeightTons: load?.cargo?.weight ?? unload?.cargo?.weight ?? null,
    cargoVolumeM3: load?.cargo?.volume ?? unload?.cargo?.volume ?? null,
    bodyType: dto.cargo.body_type,
    currentPrice: dto.trading.price.current,
    currentPriceNoVat: dto.trading.price.current_no_vat,
    pricePerKm: dto.trading.price.price_per_km,
    hasMyBet: dto.trading.your.bet,
    myLastBet: dto.trading.your.last_bet,
    isAvailable: dto.trading.can_set_bet,
    isBidder: dto.trading.is_bidder,
    canSetBet: dto.trading.can_set_bet,
    organizerName: dto.organizer.organization_name,
    contacts: dto.contacts.map((contact) => ({
      name: contact.name,
      phone: contact.phone,
      email: contact.email,
    })),
    points: dto.routes.map((point) => ({
      rowNum: point.row_num,
      opType: point.op_type,
      city: point.location.city_name,
      address: point.location.loading_address,
      dateFrom: point.start_date,
      dateTo: point.end_date,
      contactName: point.contact?.name ?? null,
      contactPhone: point.contact?.phone ?? null,
    })),
    vehicleRequirements: [
      car?.type,
      car?.weight != null ? `${car.weight} т` : null,
      car?.volume != null ? `${car.volume} м³` : null,
    ]
      .filter(Boolean)
      .join(' · '),
    paymentTerms: [
      dto.payment.form,
      dto.payment.condition,
      dto.payment.delay != null
        ? `отсрочка ${dto.payment.delay} (${dto.payment.delay_type ?? '—'})`
        : null,
    ]
      .filter(Boolean)
      .join(' · '),
    startPrice: moneyPair(dto.trading.price.start, dto.trading.price.start_no_vat),
    availablePrice: moneyPair(dto.trading.price.available, dto.trading.price.available_no_vat),
    minPrice: moneyPair(dto.trading.price.min, dto.trading.price.min_no_vat),
    maxPrice: moneyPair(dto.trading.price.max, dto.trading.price.max_no_vat),
    betStep: moneyPair(dto.trading.price.step, dto.trading.price.step_no_vat),
    myBetPrice: dto.trading.your.last_bet,
    myBetPriceWithVat: dto.trading.your.last_bet_with_vat,
    hideBetsHistory: dto.trading.hide_bets_history || Boolean(dto.hide_bets_history),
    hidePointsAddressAndContacts: dto.trading.hide_points_address_and_contacts,
    noViewCargoPrice: dto.trading.no_view_cargo_price,
    bidMeasurementType: dto.trading.bid_measurement_type,
  };
};

export const mapBetItem = (bet: ApiBetItem, auctionUuid: string): Bet => ({
  id: bet.id,
  auctionId: bet.auction_id,
  auctionUuid,
  priceWithVat: bet.price_with_vat,
  priceNoVat: bet.price_no_vat,
  organizationName: bet.organization_name || 'Перевозчик',
  organizationId: bet.organization_id,
  place: bet.place,
  isWin: bet.is_win,
  isRejected: bet.is_rejected,
  isCounter: bet.is_counter,
  cancelReason: bet.cancel_reason,
  isMine: bet.organization_id === CURRENT_ORGANIZATION_ID,
  createdAt: bet.created_at,
  contactName: bet.contact_name,
  contactPhone: bet.contact_phone,
});

/** UI query → OpenAPI `AuctionListRequest` (только ключевые фильтры из ТЗ). */
export const toApiListRequest = (query: AuctionListQuery): ApiAuctionListRequest => {
  const statusCodes = [
    ...(query.status
      ? [AUCTION_STATUS_CODE[query.status as keyof typeof AUCTION_STATUS_CODE]]
      : []),
    ...(query.statuses ?? [])
      .map((status) => AUCTION_STATUS_CODE[status as keyof typeof AUCTION_STATUS_CODE])
      .filter((code): code is number => code != null),
  ];

  const uniqueStatuses = [...new Set(statusCodes)];

  return {
    page: query.page,
    per_page: query.pageSize,
    cargo_num: query.cargoNum,
    statuses: uniqueStatuses.length > 0 ? uniqueStatuses : undefined,
    auc_type: query.aucType && query.aucType !== 'Unknown' ? [query.aucType] : undefined,
    load_city: query.loadCity,
    unload_city: query.unloadCity,
    load_date_from: query.loadDateFrom,
    load_date_to: query.loadDateTo,
    is_available: query.isAvailable,
    is_bidder: query.isBidder,
    current_price_from: query.priceFrom ?? null,
    current_price_to: query.priceTo ?? null,
  };
};
