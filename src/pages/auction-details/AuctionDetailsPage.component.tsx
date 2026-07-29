import { Stack, Typography } from '@mui/material';
import { useParams } from '@tanstack/react-router';

import { PageStub } from '@shared/ui/PageStub.component';
import { RouterButton } from '@shared/ui/RouterButton.component';

export const AuctionDetailsPage = () => {
  const { auctionUuid } = useParams({ from: '/auctions/$auctionUuid' });

  return (
    <PageStub
      title="Карточка аукциона"
      description="Детальные данные, маршрут, груз и параметры торгов — на следующем этапе."
    >
      <Typography variant="body2" color="text.secondary">
        auctionUuid: {auctionUuid}
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <RouterButton to="/" variant="outlined">
          К списку
        </RouterButton>
        <RouterButton to="/auctions/$auctionUuid/bets" params={{ auctionUuid }} variant="outlined">
          Ставки
        </RouterButton>
        <RouterButton to="/auctions/$auctionUuid/bet" params={{ auctionUuid }} variant="contained">
          Сделать ставку
        </RouterButton>
      </Stack>
    </PageStub>
  );
};
