import { Stack, Typography } from '@mui/material';
import { useParams } from '@tanstack/react-router';

import { PageStub } from '@shared/ui/PageStub.component';
import { RouterButton } from '@shared/ui/RouterButton.component';

export const AuctionPlaceBetPage = () => {
  const { auctionUuid } = useParams({ from: '/auctions/$auctionUuid/bet' });

  return (
    <PageStub
      title="Сделать ставку"
      description="Форма на React Hook Form + Zod (min/max/step, can_set_bet) — следующий этап."
    >
      <Typography variant="body2" color="text.secondary">
        auctionUuid: {auctionUuid}
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <RouterButton to="/auctions/$auctionUuid" params={{ auctionUuid }} variant="outlined">
          К карточке
        </RouterButton>
        <RouterButton to="/auctions/$auctionUuid/bets" params={{ auctionUuid }} variant="outlined">
          К ставкам
        </RouterButton>
      </Stack>
    </PageStub>
  );
};
