import {
  Chip,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useQuery } from '@tanstack/react-query';

import { auctionKeys, fetchAuctionBets } from '@entities/auction/api/auctionApi';
import { formatMoney } from '@entities/auction/lib/labels';
import { ContentSkeleton } from '@shared/ui/ContentSkeleton.component';
import { EmptyState } from '@shared/ui/EmptyState.component';
import { ErrorState } from '@shared/ui/ErrorState.component';
import { RouterButton } from '@shared/ui/RouterButton.component';

type AuctionBetsWidgetProps = {
  auctionUuid: string;
};

export const AuctionBetsWidget = ({ auctionUuid }: AuctionBetsWidgetProps) => {
  const betsQuery = useQuery({
    queryKey: auctionKeys.bets(auctionUuid),
    queryFn: () => fetchAuctionBets(auctionUuid),
  });

  if (betsQuery.isLoading) {
    return <ContentSkeleton rows={4} />;
  }

  if (betsQuery.isError || !betsQuery.data) {
    return (
      <ErrorState
        onRetry={() => {
          void betsQuery.refetch();
        }}
      />
    );
  }

  const { items, participantsCount, hideBetsHistory } = betsQuery.data;

  return (
    <Stack spacing={3}>
      <Stack spacing={1}>
        <Typography variant="h4" component="h1" fontWeight={700}>
          История ставок
        </Typography>
        <Typography color="text.secondary">Участников: {participantsCount}</Typography>
      </Stack>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <RouterButton to="/auctions/$auctionUuid" params={{ auctionUuid }} variant="outlined">
          К карточке
        </RouterButton>
        <RouterButton to="/auctions/$auctionUuid/bet" params={{ auctionUuid }} variant="contained">
          Сделать ставку
        </RouterButton>
      </Stack>

      {hideBetsHistory ? (
        <EmptyState
          title="История ставок скрыта"
          description="Организатор ограничил просмотр ставок (`hide_bets_history`)."
        />
      ) : null}

      {!hideBetsHistory && items.length === 0 ? (
        <EmptyState title="Ставок пока нет" description="Будьте первым участником торгов." />
      ) : null}

      {!hideBetsHistory && items.length > 0 ? (
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Место</TableCell>
              <TableCell>Перевозчик</TableCell>
              <TableCell>С НДС</TableCell>
              <TableCell>Без НДС</TableCell>
              <TableCell>Статус</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((bet) => (
              <TableRow key={bet.id} selected={bet.isMine}>
                <TableCell>{bet.rank}</TableCell>
                <TableCell>
                  {bet.carrierName}
                  {bet.isMine ? ' (я)' : ''}
                </TableCell>
                <TableCell>{formatMoney(bet.priceWithVat)}</TableCell>
                <TableCell>{formatMoney(bet.priceWithoutVat)}</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                    {bet.isWinner ? <Chip size="small" color="success" label="Победитель" /> : null}
                    {bet.isCancelled ? (
                      <Chip size="small" color="warning" label={bet.cancelReason ?? 'Отменена'} />
                    ) : null}
                    {!bet.isWinner && !bet.isCancelled ? (
                      <Chip size="small" label="Активна" variant="outlined" />
                    ) : null}
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : null}
    </Stack>
  );
};
