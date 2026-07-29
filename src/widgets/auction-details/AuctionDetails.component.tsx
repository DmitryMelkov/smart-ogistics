import { Chip, Divider, Stack, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';

import { auctionKeys, fetchAuctionDetail } from '@entities/auction/api/auctionApi';
import {
  AUCTION_STATUS_LABELS,
  AUCTION_TYPE_LABELS,
  TRADING_STATUS_LABELS,
  formatDate,
  formatMoney,
} from '@entities/auction/lib/labels';
import { AUCTION_LIST_SEARCH_DEFAULTS } from '@features/auction-filters/model/searchParamsSchema';
import { ContentSkeleton } from '@shared/ui/ContentSkeleton.component';
import { ErrorState } from '@shared/ui/ErrorState.component';
import { RouterButton } from '@shared/ui/RouterButton.component';

type AuctionDetailsWidgetProps = {
  auctionUuid: string;
};

export const AuctionDetailsWidget = ({ auctionUuid }: AuctionDetailsWidgetProps) => {
  const detailQuery = useQuery({
    queryKey: auctionKeys.detail(auctionUuid),
    queryFn: () => fetchAuctionDetail(auctionUuid),
  });

  if (detailQuery.isLoading) {
    return <ContentSkeleton rows={6} />;
  }

  if (detailQuery.isError || !detailQuery.data) {
    return (
      <ErrorState
        title="Аукцион не найден"
        onRetry={() => {
          void detailQuery.refetch();
        }}
      />
    );
  }

  const auction = detailQuery.data;
  const showContacts = !auction.hidePointsAddressAndContacts;
  const showPrice = !auction.noViewCargoPrice;

  return (
    <Stack spacing={3}>
      <Stack spacing={1}>
        <Typography variant="h4" component="h1" fontWeight={700}>
          {auction.cargoNum}
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          <Chip label={AUCTION_TYPE_LABELS[auction.aucType]} />
          <Chip label={AUCTION_STATUS_LABELS[auction.status]} color="primary" />
          <Chip label={TRADING_STATUS_LABELS[auction.tradingStatus]} />
        </Stack>
      </Stack>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <RouterButton to="/" search={AUCTION_LIST_SEARCH_DEFAULTS} variant="outlined">
          К списку
        </RouterButton>
        <RouterButton to="/auctions/$auctionUuid/bets" params={{ auctionUuid }} variant="outlined">
          Ставки
        </RouterButton>
        <RouterButton
          to="/auctions/$auctionUuid/bet"
          params={{ auctionUuid }}
          variant="contained"
          disabled={!auction.canSetBet}
        >
          {auction.hasMyBet ? 'Изменить ставку' : 'Сделать ставку'}
        </RouterButton>
      </Stack>

      <Divider />

      <Stack spacing={1}>
        <Typography variant="h6">Организатор</Typography>
        <Typography>{auction.organizerName}</Typography>
        {showContacts ? (
          <Typography variant="body2" color="text.secondary">
            {auction.contactName ?? 'Контакт скрыт'} · {auction.contactPhone ?? '—'}
          </Typography>
        ) : (
          <Typography variant="body2" color="text.secondary">
            Контакты скрыты условиями аукциона.
          </Typography>
        )}
      </Stack>

      <Stack spacing={1}>
        <Typography variant="h6">Маршрут</Typography>
        {auction.points.map((point) => (
          <Typography key={point.id} variant="body2">
            {point.type}: {point.city}
            {showContacts && point.address ? ` · ${point.address}` : ''}
            {point.dateFrom ? ` · ${formatDate(point.dateFrom)}` : ''}
          </Typography>
        ))}
      </Stack>

      <Stack spacing={1}>
        <Typography variant="h6">Груз и ТС</Typography>
        <Typography>
          {auction.cargoName}: {auction.cargoWeightTons} т / {auction.cargoVolumeM3} м³ /{' '}
          {auction.bodyType}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {auction.vehicleRequirements}
        </Typography>
      </Stack>

      <Stack spacing={1}>
        <Typography variant="h6">Оплата и торги</Typography>
        <Typography variant="body2">{auction.paymentTerms}</Typography>
        {showPrice ? (
          <>
            <Typography>
              Текущая: {formatMoney(auction.currentPrice)}
              {auction.availablePrice != null
                ? ` · доступная: ${formatMoney(auction.availablePrice)}`
                : ''}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              min {auction.minPrice ?? '—'} / max {auction.maxPrice ?? '—'} / шаг{' '}
              {formatMoney(auction.betStep)}
            </Typography>
          </>
        ) : (
          <Typography variant="body2" color="text.secondary">
            Цена скрыта (`no_view_cargo_price`).
          </Typography>
        )}
        <Typography variant="body2">
          Моя ставка: {auction.myBetPrice != null ? formatMoney(auction.myBetPrice) : 'нет'}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          can_set_bet: {auction.canSetBet ? 'да' : 'нет'} · hide_bets_history:{' '}
          {auction.hideBetsHistory ? 'да' : 'нет'}
        </Typography>
      </Stack>
    </Stack>
  );
};
