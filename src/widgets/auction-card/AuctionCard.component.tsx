import { Button, Chip, Stack, Typography } from '@mui/material';
import { useQueryClient } from '@tanstack/react-query';

import { auctionKeys, fetchAuctionDetail } from '@entities/auction/api/auctionApi';
import {
  AUCTION_STATUS_LABELS,
  AUCTION_TYPE_LABELS,
  TRADING_STATUS_LABELS,
  formatDate,
  formatMoney,
} from '@entities/auction/lib/labels';
import type { AuctionListItem } from '@entities/auction/model';
import { RouterButton } from '@shared/ui/RouterButton.component';

import { AuctionCardRoot } from './styled';

type AuctionCardProps = {
  auction: AuctionListItem;
};

const resolvePrimaryAction = (auction: AuctionListItem) => {
  if (auction.status !== 'active' || !auction.isAvailable) {
    return { label: 'Недоступно', disabled: true, to: null as null };
  }
  if (auction.hasMyBet) {
    return {
      label: 'Изменить ставку',
      disabled: false,
      to: '/auctions/$auctionUuid/bet' as const,
    };
  }
  return {
    label: 'Сделать ставку',
    disabled: false,
    to: '/auctions/$auctionUuid/bet' as const,
  };
};

export const AuctionCard = ({ auction }: AuctionCardProps) => {
  const queryClient = useQueryClient();
  const action = resolvePrimaryAction(auction);

  const prefetchDetail = () => {
    void queryClient.prefetchQuery({
      queryKey: auctionKeys.detail(auction.uuid),
      queryFn: () => fetchAuctionDetail(auction.uuid),
    });
  };

  return (
    <AuctionCardRoot onMouseEnter={prefetchDetail} onFocus={prefetchDetail}>
      <Stack spacing={1.5}>
        <Stack direction="row" justifyContent="space-between" gap={1} flexWrap="wrap">
          <Typography variant="h6" component="h2">
            {auction.cargoNum}
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Chip size="small" label={AUCTION_TYPE_LABELS[auction.aucType]} />
            <Chip size="small" label={AUCTION_STATUS_LABELS[auction.status]} color="primary" />
            <Chip size="small" label={TRADING_STATUS_LABELS[auction.tradingStatus]} />
          </Stack>
        </Stack>

        <Typography>
          {auction.loadCity} → {auction.unloadCity}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Погрузка {formatDate(auction.loadDate)} · Выгрузка {formatDate(auction.unloadDate)}
        </Typography>
        <Typography variant="body2">
          {auction.cargoName}: {auction.cargoWeightTons} т / {auction.cargoVolumeM3} м³ /{' '}
          {auction.bodyType}
        </Typography>
        <Typography>
          {formatMoney(auction.currentPrice)} · {formatMoney(auction.pricePerKm)}/км · шаг{' '}
          {formatMoney(auction.betStep)}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Моя ставка: {auction.hasMyBet ? 'есть' : 'нет'}
        </Typography>

        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          <RouterButton
            to="/auctions/$auctionUuid"
            params={{ auctionUuid: auction.uuid }}
            variant="outlined"
            size="small"
          >
            Открыть
          </RouterButton>
          {action.to ? (
            <RouterButton
              to={action.to}
              params={{ auctionUuid: auction.uuid }}
              variant="contained"
              size="small"
              disabled={action.disabled}
            >
              {action.label}
            </RouterButton>
          ) : (
            <Button variant="contained" size="small" disabled>
              {action.label}
            </Button>
          )}
          <RouterButton
            to="/auctions/$auctionUuid/bets"
            params={{ auctionUuid: auction.uuid }}
            variant="text"
            size="small"
          >
            Смотреть ставки
          </RouterButton>
        </Stack>
      </Stack>
    </AuctionCardRoot>
  );
};
