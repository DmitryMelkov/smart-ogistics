import { auctionStatusFromCode } from '@entities/auction/model';
import { CURRENT_ORGANIZATION_ID } from '@shared/config';
import type {
  ApiAuctionListItem,
  ApiAuctionListRequest,
  ApiAuctionShowResponse,
  ApiBetItem,
} from '@shared/api/types/auctions';

type AuctionRecord = {
  list: ApiAuctionListItem;
  detail: ApiAuctionShowResponse;
};

const noVat = (price: number) => Math.round((price / 1.2) * 100) / 100;

const createRecord = (input: {
  id: number;
  uuid: string;
  cargoNum: string;
  aucType: ApiAuctionListItem['main']['auc_type'];
  status: ApiAuctionListItem['trading']['status'];
  tradingStatus: ApiAuctionListItem['trading']['status_mobile'];
  loadCity: string;
  unloadCity: string;
  loadDate: string;
  unloadDate: string;
  cargoName: string;
  weight: number;
  volume: number;
  bodyType: string;
  current: number;
  step: number;
  hasMyBet: boolean;
  isAvailable: boolean;
  isBidder: boolean;
  canSetBet: boolean;
  hideBetsHistory?: boolean;
  hideContacts?: boolean;
  noViewCargoPrice?: boolean;
}): AuctionRecord => {
  const currentNoVat = noVat(input.current);
  const stepNoVat = noVat(input.step);
  const available = Math.max(input.current - input.step, input.step);
  const min = Math.max(input.current - input.step * 20, input.step);
  const max = input.aucType === 'Up' ? input.current + input.step * 20 : input.current;
  const myLast = input.hasMyBet ? input.current : null;

  const list: ApiAuctionListItem = {
    main: {
      id: input.id,
      cargo_num: input.cargoNum,
      cargo_date: `${input.loadDate}T00:00:00`,
      auc_type: input.aucType,
      order_uid: input.uuid,
      created_at: '2026-07-01T10:00:00',
      priority_sort: 0,
      is_assembly: false,
      price_per_km: Math.round(currentNoVat / 800),
    },
    organizer: {
      subscriber_id: 100 + input.id,
      organization_id: 300 + input.id,
      organization_name: `Организатор ${input.id}`,
      organization_inn: '7703769184',
      organization_kpp: '770301001',
      is_hide_organization: false,
    },
    route: {
      load: {
        city: input.loadCity,
        address: input.hideContacts ? null : `ул. Погрузки, ${input.id}`,
        date: `${input.loadDate}T09:00:00+03:00`,
        city_gc_id: input.id,
        points_count: 1,
      },
      unload: {
        city: input.unloadCity,
        address: input.hideContacts ? null : `ул. Выгрузки, ${input.id}`,
        date: `${input.unloadDate}T18:00:00+03:00`,
        city_gc_id: input.id + 100,
        points_count: 1,
      },
    },
    cargo: {
      name: input.cargoName,
      weight: input.weight,
      volume: input.volume,
      body_type: input.bodyType,
      truck_count: 1,
      is_cargo: true,
      is_international: false,
      containered: false,
    },
    trading: {
      status: input.status,
      status_mobile: input.tradingStatus,
      start_time: '2026-07-28T09:00:00',
      stop_time: '2026-08-15T18:00:00',
      bid_measurement_type: 'PerRoute',
      can_set_bet: input.canSetBet,
      allow_counter_bets: true,
      hide_points_address_and_contacts: Boolean(input.hideContacts),
      direction: null,
      comment: null,
      is_bidder: input.isBidder,
      is_available: input.isAvailable,
      is_accredited: true,
      is_favorite: false,
      price: {
        start: input.current + input.step * 2,
        current: input.current,
        current_no_vat: currentNoVat,
      },
      your: {
        bet: input.hasMyBet,
        last_bet: myLast,
      },
      red_bet_with_vat: false,
      red_bet_no_vat: false,
      is_last_bet_with_vat: true,
    },
    payment: {
      form: 'безналичный',
      currency_code: 'RUB',
      consignor: null,
      consignee: null,
    },
  };

  const detail: ApiAuctionShowResponse = {
    main: {
      id: input.id,
      cargo_num: input.cargoNum,
      cargo_date: `${input.loadDate}T00:00:00`,
      order_uid: input.uuid,
      auc_type: input.aucType,
      created_at: '2026-07-01T10:00:00',
    },
    organizer: {
      subscriber_id: 100 + input.id,
      subscriber_code: null,
      infobase_code: null,
      organization_name: `Организатор ${input.id}`,
      organization_inn: '7703769184',
      organization_kpp: '770301001',
      organization_id: 300 + input.id,
    },
    contacts: input.hideContacts
      ? []
      : [
          {
            name: 'Иван Петров',
            phone: `+7 900 000-00-0${input.id}`,
            work_phone: null,
            uid: null,
            email: 'trade@example.com',
          },
        ],
    cargo: {
      price: input.current,
      currency: 'RUB',
      is_international: false,
      distance: 800,
      truck_count: 1,
      body_type: input.bodyType,
      temp_from: null,
      temp_to: null,
      loading_types: { side: true, top: false, rear: true, full: false },
      docs: { tir: false, cmr: true, t1: false, med: false },
      car: {
        type: 'еврофура',
        weight: 20,
        volume: 90,
        width: 2.4,
        length: 13.6,
        height: 2.7,
      },
    },
    trading: {
      status: input.status,
      status_mobile: input.tradingStatus,
      start_time: '2026-07-28T09:00:00',
      stop_time: '2026-08-15T18:00:00',
      bid_measurement_type: 'PerRoute',
      can_set_bet: input.canSetBet,
      allow_counter_bets: true,
      hide_bets_history: Boolean(input.hideBetsHistory),
      hide_places: false,
      no_view_cargo_price: Boolean(input.noViewCargoPrice),
      hide_points_address_and_contacts: Boolean(input.hideContacts),
      is_bidder: input.isBidder,
      is_favorite: false,
      is_last_bet_with_vat: true,
      red_bet_with_vat: false,
      red_bet_no_vat: false,
      send_deal_before_load: false,
      chat_id: null,
      price: {
        start: input.current + input.step * 2,
        start_no_vat: noVat(input.current + input.step * 2),
        current: input.current,
        current_no_vat: currentNoVat,
        available,
        available_no_vat: noVat(available),
        min,
        min_no_vat: noVat(min),
        max,
        max_no_vat: noVat(max),
        step: input.step,
        step_no_vat: stepNoVat,
        price_per_km: Math.round(currentNoVat / 800),
      },
      your: {
        bet: input.hasMyBet,
        last_bet: myLast,
        last_bet_with_vat: myLast,
        win: input.tradingStatus === 'Winner',
      },
      settings: {
        prolong_after_bet: 10,
        winner_confirm: 1,
        winner_counter_mode: null,
        transmission_time_in: 24,
        coefficient: 10,
      },
    },
    payment: {
      condition: 'по оригиналам документов',
      condition_predefined: null,
      form: 'безналичный',
      delay: 10,
      delay_type: 'WorkDays',
      currency_code: 'RUB',
      prepay: null,
    },
    assembly: { num: null, date: null },
    routes: [
      {
        row_num: 1,
        op_type: 'Loading',
        start_date: `${input.loadDate}T09:00:00+03:00`,
        end_date: `${input.loadDate}T18:00:00+03:00`,
        comment: null,
        contractor: null,
        contractor_inn: null,
        location: {
          city_name: input.loadCity,
          city_full_name: input.loadCity,
          city_gc_id: input.id,
          loading_address: input.hideContacts ? null : `ул. Погрузки, ${input.id}`,
          lon: null,
          lat: null,
        },
        cargo: {
          name: input.cargoName,
          package_name: null,
          weight: input.weight,
          volume: input.volume,
          length: null,
          width: null,
          height: null,
          oversized: false,
          package_amount: null,
        },
        contact: input.hideContacts ? null : { name: 'Склад погрузки', phone: '+7 900 111-00-01' },
      },
      {
        row_num: 2,
        op_type: 'Unloading',
        start_date: `${input.unloadDate}T09:00:00+03:00`,
        end_date: `${input.unloadDate}T18:00:00+03:00`,
        comment: null,
        contractor: null,
        contractor_inn: null,
        location: {
          city_name: input.unloadCity,
          city_full_name: input.unloadCity,
          city_gc_id: input.id + 100,
          loading_address: input.hideContacts ? null : `ул. Выгрузки, ${input.id}`,
          lon: null,
          lat: null,
        },
        cargo: {
          name: input.cargoName,
          package_name: null,
          weight: input.weight,
          volume: input.volume,
          length: null,
          width: null,
          height: null,
          oversized: false,
          package_amount: null,
        },
        contact: input.hideContacts ? null : { name: 'Склад выгрузки', phone: '+7 900 222-00-02' },
      },
    ],
    admitted_organizations: [],
    hide_bets_history: Boolean(input.hideBetsHistory),
  };

  return { list, detail };
};

const records: AuctionRecord[] = [
  createRecord({
    id: 1001,
    uuid: '00000000-0000-4000-8000-000000000001',
    cargoNum: 'CRG-1001',
    aucType: 'Down',
    status: 'Auction',
    tradingStatus: 'Leading',
    loadCity: 'Москва',
    unloadCity: 'Казань',
    loadDate: '2026-08-01',
    unloadDate: '2026-08-02',
    cargoName: 'Сборный груз',
    weight: 12.5,
    volume: 40,
    bodyType: 'тент',
    current: 85000,
    step: 1000,
    hasMyBet: true,
    isAvailable: true,
    isBidder: true,
    canSetBet: true,
  }),
  createRecord({
    id: 1002,
    uuid: '00000000-0000-4000-8000-000000000002',
    cargoNum: 'CRG-1002',
    aucType: 'Up',
    status: 'Auction',
    tradingStatus: 'Losing',
    loadCity: 'Санкт-Петербург',
    unloadCity: 'Москва',
    loadDate: '2026-08-03',
    unloadDate: '2026-08-04',
    cargoName: 'Паллеты',
    weight: 8,
    volume: 28,
    bodyType: 'реф',
    current: 62000,
    step: 500,
    hasMyBet: true,
    isAvailable: true,
    isBidder: true,
    canSetBet: true,
  }),
  createRecord({
    id: 1003,
    uuid: '00000000-0000-4000-8000-000000000003',
    cargoNum: 'CRG-1003',
    aucType: 'FixPrice',
    status: 'WaitDeal',
    tradingStatus: 'NotParticipating',
    loadCity: 'Екатеринбург',
    unloadCity: 'Новосибирск',
    loadDate: '2026-08-05',
    unloadDate: '2026-08-07',
    cargoName: 'Оборудование',
    weight: 18,
    volume: 55,
    bodyType: 'бортовой',
    current: 140000,
    step: 2000,
    hasMyBet: false,
    isAvailable: true,
    isBidder: false,
    canSetBet: false,
    hideBetsHistory: true,
    hideContacts: true,
  }),
  createRecord({
    id: 1004,
    uuid: '00000000-0000-4000-8000-000000000004',
    cargoNum: 'CRG-1004',
    aucType: 'Request',
    status: 'Finished',
    tradingStatus: 'Winner',
    loadCity: 'Краснодар',
    unloadCity: 'Ростов-на-Дону',
    loadDate: '2026-07-20',
    unloadDate: '2026-07-21',
    cargoName: 'Продукты',
    weight: 6,
    volume: 18,
    bodyType: 'реф',
    current: 31000,
    step: 500,
    hasMyBet: true,
    isAvailable: false,
    isBidder: true,
    canSetBet: false,
  }),
  createRecord({
    id: 1005,
    uuid: '00000000-0000-4000-8000-000000000005',
    cargoNum: 'CRG-1005',
    aucType: 'Down',
    status: 'Auction',
    tradingStatus: 'NotParticipating',
    loadCity: 'Нижний Новгород',
    unloadCity: 'Москва',
    loadDate: '2026-08-10',
    unloadDate: '2026-08-11',
    cargoName: 'Металлопрокат',
    weight: 22,
    volume: 12,
    bodyType: 'открытый',
    current: 99000,
    step: 1000,
    hasMyBet: false,
    isAvailable: true,
    isBidder: false,
    canSetBet: true,
  }),
];

let bets: ApiBetItem[] = [
  {
    id: 1,
    created_at: '2026-07-28T10:00:00',
    auction_id: 1001,
    subscriber_id: 13,
    contact_name: 'Мой контакт',
    contact_phone: '+79001112233',
    price_with_vat: 85000,
    price_no_vat: noVat(85000),
    organization_id: CURRENT_ORGANIZATION_ID,
    organization_inn: '9616244307',
    organization_name: 'Мой перевозчик',
    transporter_comment: null,
    is_rejected: false,
    is_counter: false,
    place: 1,
    is_win: false,
    run_number: 0,
    cancel_reason: '',
    price_info: {
      price_with_vat: 85000,
      price_no_vat: noVat(85000),
      payment_type: null,
      vat_rate: 20,
    },
  },
  {
    id: 2,
    created_at: '2026-07-28T09:30:00',
    auction_id: 1001,
    subscriber_id: 21,
    contact_name: 'Петр Сидоров',
    contact_phone: '+79004445566',
    price_with_vat: 87000,
    price_no_vat: noVat(87000),
    organization_id: 88,
    organization_inn: '7701234567',
    organization_name: 'ТрансЛайн',
    transporter_comment: null,
    is_rejected: false,
    is_counter: false,
    place: 2,
    is_win: false,
    run_number: 0,
    cancel_reason: '',
    price_info: {
      price_with_vat: 87000,
      price_no_vat: noVat(87000),
      payment_type: null,
      vat_rate: 20,
    },
  },
  {
    id: 3,
    created_at: '2026-07-28T11:00:00',
    auction_id: 1002,
    subscriber_id: 13,
    contact_name: 'Мой контакт',
    contact_phone: '+79001112233',
    price_with_vat: 64000,
    price_no_vat: noVat(64000),
    organization_id: CURRENT_ORGANIZATION_ID,
    organization_inn: '9616244307',
    organization_name: 'Мой перевозчик',
    transporter_comment: null,
    is_rejected: false,
    is_counter: false,
    place: 2,
    is_win: false,
    run_number: 0,
    cancel_reason: '',
    price_info: {
      price_with_vat: 64000,
      price_no_vat: noVat(64000),
      payment_type: null,
      vat_rate: 20,
    },
  },
  {
    id: 4,
    created_at: '2026-07-28T08:00:00',
    auction_id: 1002,
    subscriber_id: 33,
    contact_name: 'Алексей',
    contact_phone: '+79007778899',
    price_with_vat: 62000,
    price_no_vat: noVat(62000),
    organization_id: 91,
    organization_inn: '7801112233',
    organization_name: 'СеверЛогистик',
    transporter_comment: null,
    is_rejected: true,
    is_counter: false,
    place: null,
    is_win: false,
    run_number: 0,
    cancel_reason: 'Отозвана участником',
    price_info: {
      price_with_vat: 62000,
      price_no_vat: noVat(62000),
      payment_type: null,
      vat_rate: 20,
    },
  },
  {
    id: 5,
    created_at: '2026-07-19T12:00:00',
    auction_id: 1004,
    subscriber_id: 13,
    contact_name: 'Мой контакт',
    contact_phone: '+79001112233',
    price_with_vat: 31000,
    price_no_vat: noVat(31000),
    organization_id: CURRENT_ORGANIZATION_ID,
    organization_inn: '9616244307',
    organization_name: 'Мой перевозчик',
    transporter_comment: null,
    is_rejected: false,
    is_counter: false,
    place: 1,
    is_win: true,
    run_number: 0,
    cancel_reason: '',
    price_info: {
      price_with_vat: 31000,
      price_no_vat: noVat(31000),
      payment_type: null,
      vat_rate: 20,
    },
  },
];

const findByUuid = (auctionUuid: string) =>
  records.find((record) => record.list.main.order_uid === auctionUuid);

const dateOnly = (value: string | null | undefined) => {
  if (!value) {
    return '';
  }
  return value.slice(0, 10);
};

export const filterAuctionList = (
  request: ApiAuctionListRequest,
): { data: ApiAuctionListItem[]; total: number; page: number; perPage: number } => {
  const page = request.page && request.page > 0 ? request.page : 1;
  const perPage = request.per_page && request.per_page > 0 ? Math.min(request.per_page, 50) : 20;

  const filtered = records.filter(({ list }) => {
    if (
      request.cargo_num &&
      !list.main.cargo_num.toLowerCase().includes(request.cargo_num.toLowerCase())
    ) {
      return false;
    }

    if (request.statuses && request.statuses.length > 0) {
      const allowed = request.statuses
        .map((code) => auctionStatusFromCode(code))
        .filter((status): status is NonNullable<typeof status> => status != null);
      if (allowed.length > 0 && !allowed.includes(list.trading.status)) {
        return false;
      }
    }

    if (request.auc_type && request.auc_type.length > 0) {
      if (
        !request.auc_type.includes(list.main.auc_type as 'Request' | 'Up' | 'Down' | 'FixPrice')
      ) {
        return false;
      }
    }

    if (request.load_city && list.route.load.city !== request.load_city) {
      return false;
    }
    if (request.unload_city && list.route.unload.city !== request.unload_city) {
      return false;
    }

    const loadDate = dateOnly(list.route.load.date);
    if (request.load_date_from && loadDate < dateOnly(request.load_date_from)) {
      return false;
    }
    if (request.load_date_to && loadDate > dateOnly(request.load_date_to)) {
      return false;
    }

    if (request.is_available != null && list.trading.is_available !== request.is_available) {
      return false;
    }
    if (request.is_bidder != null && list.trading.is_bidder !== request.is_bidder) {
      return false;
    }

    const current = list.trading.price?.current ?? 0;
    if (request.current_price_from != null && current < request.current_price_from) {
      return false;
    }
    if (request.current_price_to != null && current > request.current_price_to) {
      return false;
    }

    return true;
  });

  const start = (page - 1) * perPage;
  const pageItems = filtered
    .slice(start, start + perPage)
    .map((record) => structuredClone(record.list));

  return {
    data: pageItems,
    total: filtered.length,
    page,
    perPage,
  };
};

export const auctionsStore = {
  list(request: ApiAuctionListRequest = {}) {
    const result = filterAuctionList(request);
    const lastPage = Math.max(1, Math.ceil(result.total / result.perPage));
    const from = result.total === 0 ? null : (result.page - 1) * result.perPage + 1;
    const to = result.total === 0 ? null : Math.min(result.page * result.perPage, result.total);

    return {
      data: result.data,
      meta: {
        current_page: result.page,
        from,
        last_page: lastPage,
        per_page: result.perPage,
        to,
        total: result.total,
      },
    };
  },

  get(auctionUuid: string) {
    const record = findByUuid(auctionUuid);
    return record ? structuredClone(record.detail) : null;
  },

  listBets(auctionUuid: string, all?: boolean | null) {
    const record = findByUuid(auctionUuid);
    if (!record) {
      return null;
    }

    if (record.detail.trading.hide_bets_history) {
      return { bets: [] as ApiBetItem[] };
    }

    const auctionId = record.list.main.id;
    let items = bets.filter((bet) => bet.auction_id === auctionId);

    if (!all) {
      items = items.filter((bet) => !bet.is_rejected && !bet.cancel_reason);
    }

    items = [...items].sort((a, b) => {
      const placeA = a.place ?? Number.MAX_SAFE_INTEGER;
      const placeB = b.place ?? Number.MAX_SAFE_INTEGER;
      return placeA - placeB;
    });

    return { bets: structuredClone(items) };
  },

  setBet(auctionUuid: string, price: number) {
    const record = findByUuid(auctionUuid);
    if (!record) {
      return { ok: false as const, status: 404 as const, title: 'Not Found' };
    }

    const { detail, list } = record;
    if (!detail.trading.can_set_bet) {
      return {
        ok: false as const,
        status: 422 as const,
        title: 'Validation Failed',
        detail: 'Ставка недоступна (can_set_bet=false)',
      };
    }

    const min = detail.trading.price.min;
    const max = detail.trading.price.max;
    const step = detail.trading.price.step ?? 1;

    if (price <= 0) {
      return {
        ok: false as const,
        status: 422 as const,
        title: 'Validation Failed',
        detail: 'price must be > 0',
      };
    }
    if (min != null && price < min) {
      return {
        ok: false as const,
        status: 422 as const,
        title: 'Validation Failed',
        detail: `price below min (${min})`,
      };
    }
    if (max != null && price > max) {
      return {
        ok: false as const,
        status: 422 as const,
        title: 'Validation Failed',
        detail: `price above max (${max})`,
      };
    }
    if (step > 0 && Math.abs(price % step) > 1e-6) {
      return {
        ok: false as const,
        status: 422 as const,
        title: 'Validation Failed',
        detail: `price must be multiple of step (${step})`,
      };
    }

    const priceNoVatValue = noVat(price);
    const available = Math.max(price - step, min ?? step);

    detail.trading.price.current = price;
    detail.trading.price.current_no_vat = priceNoVatValue;
    detail.trading.price.available = available;
    detail.trading.price.available_no_vat = noVat(available);
    detail.trading.price.price_per_km = Math.round(
      priceNoVatValue / (detail.cargo.distance || 800),
    );
    detail.trading.your = {
      bet: true,
      last_bet: price,
      last_bet_with_vat: price,
      win: false,
    };
    detail.trading.is_bidder = true;
    detail.trading.status_mobile = 'Leading';

    if (list.trading.price) {
      list.trading.price.current = price;
      list.trading.price.current_no_vat = priceNoVatValue;
    }
    list.trading.your = { bet: true, last_bet: price };
    list.trading.is_bidder = true;
    list.trading.status_mobile = 'Leading';
    list.main.price_per_km = detail.trading.price.price_per_km;

    const auctionId = list.main.id;
    bets = bets.filter(
      (bet) => !(bet.auction_id === auctionId && bet.organization_id === CURRENT_ORGANIZATION_ID),
    );

    const activeOthers = bets.filter(
      (bet) => bet.auction_id === auctionId && !bet.is_rejected && !bet.cancel_reason,
    );
    activeOthers.forEach((bet) => {
      if (bet.place != null) {
        bet.place += 1;
      }
      bet.is_win = false;
    });

    bets.push({
      id: Date.now(),
      created_at: new Date().toISOString(),
      auction_id: auctionId,
      subscriber_id: 13,
      contact_name: 'Мой контакт',
      contact_phone: '+79001112233',
      price_with_vat: price,
      price_no_vat: priceNoVatValue,
      organization_id: CURRENT_ORGANIZATION_ID,
      organization_inn: '9616244307',
      organization_name: 'Мой перевозчик',
      transporter_comment: null,
      is_rejected: false,
      is_counter: false,
      place: 1,
      is_win: false,
      run_number: 0,
      cancel_reason: '',
      price_info: {
        price_with_vat: price,
        price_no_vat: priceNoVatValue,
        payment_type: null,
        vat_rate: 20,
      },
    });

    return { ok: true as const, body: {} };
  },
};
