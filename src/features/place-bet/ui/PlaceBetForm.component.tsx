import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, Button, Stack, TextField, Typography } from '@mui/material';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';

import { auctionKeys, fetchAuctionDetail, placeAuctionBet } from '@entities/auction/api/auctionApi';
import { formatMoney } from '@entities/auction/lib/labels';
import { createBetFormSchema, type BetFormValues } from '@features/place-bet/model/betFormSchema';
import { ContentSkeleton } from '@shared/ui/ContentSkeleton.component';
import { ErrorState } from '@shared/ui/ErrorState.component';
import { RouterButton } from '@shared/ui/RouterButton.component';

type PlaceBetFormProps = {
  auctionUuid: string;
};

export const PlaceBetForm = ({ auctionUuid }: PlaceBetFormProps) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const detailQuery = useQuery({
    queryKey: auctionKeys.detail(auctionUuid),
    queryFn: () => fetchAuctionDetail(auctionUuid),
  });

  const auction = detailQuery.data;
  const schema = createBetFormSchema({
    minPrice: auction?.minPrice ?? null,
    maxPrice: auction?.maxPrice ?? null,
    betStep: auction?.betStep ?? 1,
  });

  const form = useForm<BetFormValues>({
    resolver: zodResolver(schema),
    values: {
      price: auction?.availablePrice ?? auction?.currentPrice ?? 0,
    },
  });

  const mutation = useMutation({
    mutationFn: (values: BetFormValues) => placeAuctionBet(auctionUuid, values.price),
    onSuccess: async () => {
      await Promise.all([queryClient.invalidateQueries({ queryKey: auctionKeys.all })]);
      enqueueSnackbar('Ставка принята', { variant: 'success' });
      void navigate({
        to: '/auctions/$auctionUuid',
        params: { auctionUuid },
      });
    },
    onError: (error: Error & { status?: number }) => {
      if (error.status === 422) {
        enqueueSnackbar('Ошибка валидации ставки (422)', { variant: 'error' });
        return;
      }
      enqueueSnackbar(error.message || 'Не удалось сделать ставку', { variant: 'error' });
    },
  });

  if (detailQuery.isLoading) {
    return <ContentSkeleton rows={4} />;
  }

  if (detailQuery.isError || !auction) {
    return (
      <ErrorState
        title="Аукцион не найден"
        onRetry={() => {
          void detailQuery.refetch();
        }}
      />
    );
  }

  if (!auction.canSetBet) {
    return (
      <Stack spacing={2}>
        <Alert severity="warning">Ставка недоступна: `trading.can_set_bet = false`.</Alert>
        <RouterButton to="/auctions/$auctionUuid" params={{ auctionUuid }} variant="outlined">
          К карточке
        </RouterButton>
      </Stack>
    );
  }

  return (
    <Stack
      spacing={3}
      component="form"
      onSubmit={form.handleSubmit((values) => mutation.mutate(values))}
    >
      <Stack spacing={1}>
        <Typography variant="h4" component="h1" fontWeight={700}>
          {auction.hasMyBet ? 'Изменить ставку' : 'Сделать ставку'}
        </Typography>
        <Typography color="text.secondary">
          {auction.cargoNum}: доступная цена{' '}
          {auction.availablePrice != null ? formatMoney(auction.availablePrice) : '—'}, шаг{' '}
          {formatMoney(auction.betStep)}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          min {auction.minPrice ?? '—'} · max {auction.maxPrice ?? '—'}
        </Typography>
      </Stack>

      <TextField
        label="Цена ставки"
        type="number"
        {...form.register('price')}
        error={Boolean(form.formState.errors.price)}
        helperText={form.formState.errors.price?.message}
        disabled={mutation.isPending}
      />

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <Button type="submit" variant="contained" disabled={mutation.isPending}>
          {mutation.isPending ? 'Отправка…' : 'Подтвердить'}
        </Button>
        <RouterButton to="/auctions/$auctionUuid" params={{ auctionUuid }} variant="outlined">
          Отмена
        </RouterButton>
      </Stack>
    </Stack>
  );
};
