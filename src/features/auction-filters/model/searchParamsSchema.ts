import { z } from 'zod';

import {
  FILTERABLE_AUCTION_STATUSES,
  FILTERABLE_AUCTION_TYPES,
} from '@entities/auction/lib/labels';
import type { AuctionStatus, AuctionType } from '@entities/auction/model';

const auctionStatusSchema = z.enum(FILTERABLE_AUCTION_STATUSES);
const auctionTypeSchema = z.enum(FILTERABLE_AUCTION_TYPES);

const optionalStatus = z.preprocess((value) => {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }
  return value;
}, auctionStatusSchema.optional().catch(undefined));

const optionalType = z.preprocess((value) => {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }
  return value;
}, auctionTypeSchema.optional().catch(undefined));

const optionalBoolean = z.preprocess((value) => {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }
  if (value === true || value === 'true' || value === '1') {
    return true;
  }
  if (value === false || value === 'false' || value === '0') {
    return false;
  }
  return undefined;
}, z.boolean().optional());

const optionalNumber = z.preprocess((value) => {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}, z.number().optional());

const optionalString = z.preprocess((value) => {
  if (value === undefined || value === null) {
    return undefined;
  }
  const normalized = String(value).trim();
  return normalized.length > 0 ? normalized : undefined;
}, z.string().optional());

const statusesSchema = z.preprocess((value) => {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }
  if (Array.isArray(value)) {
    return value;
  }
  return String(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}, z.array(auctionStatusSchema).optional().catch(undefined));

export const auctionListSearchSchema = z.object({
  cargo_num: optionalString,
  status: optionalStatus,
  statuses: statusesSchema,
  auc_type: optionalType,
  load_city: optionalString,
  unload_city: optionalString,
  load_date_from: optionalString,
  load_date_to: optionalString,
  is_available: optionalBoolean,
  is_bidder: optionalBoolean,
  price_from: optionalNumber,
  price_to: optionalNumber,
  page: z.preprocess((value) => {
    const parsed = Number(value ?? 1);
    return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 1;
  }, z.number().int().positive()),
  page_size: z.preprocess((value) => {
    const parsed = Number(value ?? 10);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      return 10;
    }
    return Math.min(Math.floor(parsed), 50);
  }, z.number().int().positive()),
});

export type AuctionListSearchParams = z.infer<typeof auctionListSearchSchema>;

export const AUCTION_LIST_SEARCH_DEFAULTS: AuctionListSearchParams = {
  page: 1,
  page_size: 10,
};

export const parseAuctionListSearch = (input: unknown): AuctionListSearchParams => {
  const parsed = auctionListSearchSchema.safeParse(input);
  if (!parsed.success) {
    return { ...AUCTION_LIST_SEARCH_DEFAULTS };
  }
  return parsed.data;
};

export const toAuctionListQuery = (search: AuctionListSearchParams) => ({
  cargoNum: search.cargo_num,
  status: search.status as AuctionStatus | undefined,
  statuses: search.statuses as AuctionStatus[] | undefined,
  aucType: search.auc_type as AuctionType | undefined,
  loadCity: search.load_city,
  unloadCity: search.unload_city,
  loadDateFrom: search.load_date_from,
  loadDateTo: search.load_date_to,
  isAvailable: search.is_available,
  isBidder: search.is_bidder,
  priceFrom: search.price_from,
  priceTo: search.price_to,
  page: search.page,
  pageSize: search.page_size,
});
