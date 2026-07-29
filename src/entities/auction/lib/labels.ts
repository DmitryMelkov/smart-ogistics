import type { AuctionStatus, AuctionType, TradingStatus } from '@entities/auction/model';

export const AUCTION_TYPE_LABELS: Record<AuctionType, string> = {
  Request: 'Request',
  Up: 'Up',
  Down: 'Down',
  FixPrice: 'FixPrice',
};

export const AUCTION_STATUS_LABELS: Record<AuctionStatus, string> = {
  draft: 'Черновик',
  active: 'Активен',
  finished: 'Завершён',
  cancelled: 'Отменён',
  waiting: 'Ожидание',
};

export const TRADING_STATUS_LABELS: Record<TradingStatus, string> = {
  none: 'Нет участия',
  leading: 'Leading',
  losing: 'Losing',
  winner: 'Winner',
  outbid: 'Перебит',
  participating: 'Участвую',
};

export const formatMoney = (value: number) =>
  new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(value);

export const formatDate = (value: string) => {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return new Intl.DateTimeFormat('ru-RU').format(date);
};
