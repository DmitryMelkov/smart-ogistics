import { Stack, Typography } from '@mui/material';
import { useParams } from '@tanstack/react-router';

import { PageStub } from '@shared/ui/PageStub.component';
import { RouterButton } from '@shared/ui/RouterButton.component';

export const AuctionBetsPage = () => {
  const { auctionUuid } = useParams({ from: '/auctions/$auctionUuid/bets' });

  return (
    <PageStub
      title="История ставок"
      description="Таблица ставок, empty state и hide_bets_history появятся после MSW."
    >
      <Typography variant="body2" color="text.secondary">
        auctionUuid: {auctionUuid}
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <RouterButton to="/auctions/$auctionUuid" params={{ auctionUuid }} variant="outlined">
          К карточке
        </RouterButton>
        <RouterButton to="/auctions/$auctionUuid/bet" params={{ auctionUuid }} variant="contained">
          Сделать ставку
        </RouterButton>
      </Stack>
    </PageStub>
  );
};
