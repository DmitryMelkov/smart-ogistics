import {
  Chip,
  FormControlLabel,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

import {
  auctionKeys,
  fetchAuctionBets,
  fetchAuctionDetail,
} from '@entities/auction/api/auctionApi';
import { formatDate, formatMoney } from '@entities/auction/lib/labels';
import { ContentSkeleton } from '@shared/ui/ContentSkeleton.component';
import { EmptyState } from '@shared/ui/EmptyState.component';
import { ErrorState } from '@shared/ui/ErrorState.component';
import { RouterButton } from '@shared/ui/RouterButton.component';

type AuctionBetsWidgetProps = {
  auctionUuid: string;
};

export const AuctionBetsWidget = ({ auctionUuid }: AuctionBetsWidgetProps) => {
  const [showAll, setShowAll] = useState(false);

  const detailQuery = useQuery({
    queryKey: auctionKeys.detail(auctionUuid),
    queryFn: () => fetchAuctionDetail(auctionUuid),
  });

  const betsQuery = useQuery({
    queryKey: auctionKeys.bets(auctionUuid, showAll),
    queryFn: () => fetchAuctionBets(auctionUuid, { all: showAll }),
  });

  if (betsQuery.isLoading || detailQuery.isLoading) {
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

  const { items, participantsCount } = betsQuery.data;
  const hideBetsHistory = detailQuery.data?.hideBetsHistory ?? false;
  const canSetBet = detailQuery.data?.canSetBet ?? false;

  return (
    <Stack spacing={3}>
      <Stack spacing={1}>
        <Typography variant="h4" component="h1" fontWeight={700}>
          История ставок
        </Typography>
        <Typography color="text.secondary">Участников: {participantsCount}</Typography>
      </Stack>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1}
        alignItems={{ sm: 'center' }}
        flexWrap="wrap"
        useFlexGap
      >
        <RouterButton to="/auctions/$auctionUuid" params={{ auctionUuid }} variant="outlined">
          К карточке
        </RouterButton>
        <RouterButton
          to="/auctions/$auctionUuid/bet"
          params={{ auctionUuid }}
          variant="contained"
          disabled={!canSetBet}
        >
          Сделать ставку
        </RouterButton>
        {!hideBetsHistory ? (
          <FormControlLabel
            control={
              <Switch
                checked={showAll}
                onChange={(event) => {
                  setShowAll(event.target.checked);
                }}
              />
            }
            label="Включая отменённые"
          />
        ) : null}
      </Stack>

      {hideBetsHistory ? (
        <EmptyState
          title="История ставок скрыта"
          description="Организатор ограничил просмотр истории ставок."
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
              <TableCell>Дата</TableCell>
              <TableCell>Статус</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((bet) => (
              <TableRow key={bet.id} selected={bet.isMine}>
                <TableCell>{bet.place ?? '—'}</TableCell>
                <TableCell>
                  {bet.organizationName}
                  {bet.isMine ? ' (я)' : ''}
                </TableCell>
                <TableCell>{formatMoney(bet.priceWithVat)}</TableCell>
                <TableCell>{formatMoney(bet.priceNoVat)}</TableCell>
                <TableCell>{formatDate(bet.createdAt)}</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                    {bet.isWin ? <Chip size="small" color="success" label="Победитель" /> : null}
                    {bet.isRejected || bet.cancelReason ? (
                      <Chip size="small" color="warning" label={bet.cancelReason || 'Отменена'} />
                    ) : null}
                    {bet.isCounter ? (
                      <Chip size="small" label="Встречная" variant="outlined" />
                    ) : null}
                    {!bet.isWin && !bet.isRejected && !bet.cancelReason ? (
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
