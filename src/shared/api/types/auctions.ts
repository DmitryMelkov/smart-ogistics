import type {
  AuctionStatus,
  AuctionType,
  BidMeasurementType,
  TradingStatus,
} from '@entities/auction/model';

/** DTO-слой в форме OpenAPI (snake_case). */

export type ApiAuctionType = AuctionType;
export type ApiAuctionStatus = AuctionStatus;
export type ApiTradingStatus = TradingStatus;
export type ApiBidMeasurementType = BidMeasurementType;

export type ApiAuctionListRequest = {
  page?: number;
  per_page?: number;
  cargo_num?: string;
  status?: ApiTradingStatus[];
  statuses?: number[];
  auc_type?: Array<'Request' | 'Up' | 'Down' | 'FixPrice'>;
  load_city?: string;
  unload_city?: string;
  load_date_from?: string;
  load_date_to?: string;
  is_available?: boolean;
  is_bidder?: boolean;
  current_price_from?: number | null;
  current_price_to?: number | null;
};

export type ApiAuctionListItem = {
  main: {
    id: number;
    cargo_num: string;
    cargo_date: string;
    auc_type: ApiAuctionType;
    order_uid: string;
    created_at: string;
    priority_sort: number;
    is_assembly: boolean;
    price_per_km: number | null;
  };
  organizer: {
    subscriber_id: number;
    organization_id: number;
    organization_name: string;
    organization_inn: string;
    organization_kpp: string;
    is_hide_organization: boolean;
  };
  route: {
    load: {
      city: string;
      address: string | null;
      date: string | null;
      city_gc_id: number | null;
      points_count: number;
    };
    unload: {
      city: string;
      address: string | null;
      date: string | null;
      city_gc_id: number | null;
      points_count: number;
    };
  };
  cargo: {
    name: string;
    weight: number;
    volume: number;
    body_type: string;
    truck_count: number;
    is_cargo: boolean;
    is_international: boolean | null;
    containered: boolean | null;
  };
  trading: {
    status: ApiAuctionStatus;
    status_mobile: ApiTradingStatus;
    start_time: string;
    stop_time: string;
    bid_measurement_type: ApiBidMeasurementType | null;
    can_set_bet: boolean;
    allow_counter_bets: boolean;
    hide_points_address_and_contacts: boolean;
    direction: string | null;
    comment: string | null;
    is_bidder: boolean;
    is_available: boolean;
    is_accredited: boolean;
    is_favorite: boolean;
    price: {
      start: number;
      current: number;
      current_no_vat: number;
    } | null;
    your: {
      bet: boolean;
      last_bet: number | null;
    } | null;
    red_bet_with_vat: boolean;
    red_bet_no_vat: boolean;
    is_last_bet_with_vat: boolean | null;
  };
  payment: {
    form: string | null;
    currency_code: string | null;
    consignor: string | null;
    consignee: string | null;
  };
};

export type ApiAuctionListMeta = {
  current_page: number;
  from: number | null;
  last_page: number;
  per_page: number;
  to: number | null;
  total: number;
};

export type ApiAuctionListResponse = {
  data: ApiAuctionListItem[];
  meta: ApiAuctionListMeta;
};

export type ApiAuctionShowResponse = {
  main: {
    id: number;
    cargo_num: string;
    cargo_date: string;
    order_uid: string;
    auc_type: ApiAuctionType;
    created_at: string;
  };
  organizer: {
    subscriber_id: number;
    subscriber_code: string | null;
    infobase_code: string | null;
    organization_name: string;
    organization_inn: string;
    organization_kpp: string;
    organization_id: number;
  };
  contacts: Array<{
    name: string | null;
    phone: string | null;
    work_phone: string | null;
    uid: string | null;
    email: string | null;
  }>;
  cargo: {
    price: number | null;
    currency: string | null;
    is_international: boolean | null;
    distance: number | null;
    truck_count: number | null;
    body_type: string | null;
    temp_from: number | null;
    temp_to: number | null;
    loading_types: {
      side: boolean;
      top: boolean;
      rear: boolean;
      full: boolean;
    } | null;
    docs: {
      tir: boolean;
      cmr: boolean;
      t1: boolean;
      med: boolean;
    } | null;
    car: {
      type: string | null;
      weight: number | null;
      volume: number | null;
      width: number | null;
      length: number | null;
      height: number | null;
    } | null;
  };
  trading: {
    status: ApiAuctionStatus;
    status_mobile: ApiTradingStatus;
    start_time: string;
    stop_time: string;
    bid_measurement_type: ApiBidMeasurementType | null;
    can_set_bet: boolean;
    allow_counter_bets: boolean;
    hide_bets_history: boolean;
    hide_places: boolean;
    no_view_cargo_price: boolean;
    hide_points_address_and_contacts: boolean;
    is_bidder: boolean;
    is_favorite: boolean;
    is_last_bet_with_vat: boolean | null;
    red_bet_with_vat: boolean;
    red_bet_no_vat: boolean;
    send_deal_before_load: boolean;
    chat_id: string | null;
    price: {
      start: number | null;
      start_no_vat: number | null;
      current: number | null;
      current_no_vat: number | null;
      available: number | null;
      available_no_vat: number | null;
      min: number | null;
      min_no_vat: number | null;
      max: number | null;
      max_no_vat: number | null;
      step: number | null;
      step_no_vat: number | null;
      price_per_km: number;
    };
    your: {
      bet: boolean;
      last_bet: number | null;
      last_bet_with_vat: number | null;
      win: boolean;
    };
    settings: {
      prolong_after_bet: number | null;
      winner_confirm: number | null;
      winner_counter_mode: number | null;
      transmission_time_in: number | null;
      coefficient: number | null;
    };
  };
  payment: {
    condition: string | null;
    condition_predefined: string | null;
    form: string | null;
    delay: number | null;
    delay_type: 'CalendarDays' | 'WorkDays' | 'Unknown' | null;
    currency_code: string | null;
    prepay: number | null;
  };
  assembly: {
    num: string | null;
    date: string | null;
  };
  routes: Array<{
    row_num: number;
    op_type: 'Loading' | 'Unloading' | 'Unknown';
    start_date: string | null;
    end_date: string | null;
    comment: string | null;
    contractor: string | null;
    contractor_inn: string | null;
    location: {
      city_name: string;
      city_full_name: string | null;
      city_gc_id: number | null;
      loading_address: string | null;
      lon: number | null;
      lat: number | null;
    };
    cargo: {
      name: string | null;
      package_name: string | null;
      weight: number | null;
      volume: number | null;
      length: number | null;
      width: number | null;
      height: number | null;
      oversized: boolean | null;
      package_amount: number | null;
    } | null;
    contact: {
      name: string | null;
      phone: string | null;
    } | null;
  }>;
  admitted_organizations: Array<{
    id: number;
    inn: string;
    is_main: boolean;
    name: string;
    full_name: string | null;
    site: string | null;
    subscriber_id: number | null;
    subscriber_code: string | null;
    subscriber_role: string | null;
    infobase_code: string | null;
    infobase_address: string | null;
    nalog_key: string | null;
    hide_me: boolean;
    current_vat_rate: number | null;
  }>;
  hide_bets_history?: boolean;
};

export type ApiBetItem = {
  id: number;
  created_at: string;
  auction_id: number;
  subscriber_id: number;
  contact_name: string;
  contact_phone: string;
  price_with_vat: number;
  price_no_vat: number;
  organization_id: number;
  organization_inn: string;
  organization_name: string;
  transporter_comment: string | null;
  is_rejected: boolean;
  is_counter: boolean;
  place: number | null;
  is_win: boolean;
  run_number: number;
  cancel_reason: string;
  price_info: {
    price_with_vat: number;
    price_no_vat: number;
    payment_type: string | null;
    vat_rate: number | null;
  };
};

export type ApiBetListResponse = {
  bets: ApiBetItem[];
};

export type ApiSetBetRequest = {
  price: number;
};

export type ApiProblemDetail = {
  type?: string;
  title: string;
  status: number;
  detail?: string;
  instance?: string;
};

export type ApiValidationProblem = {
  title: string;
  status: number;
  detail?: string;
  errors?: Array<{
    loc: Array<string | number>;
    msg: string;
    type?: string;
  }>;
};
