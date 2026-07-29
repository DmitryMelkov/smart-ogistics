import { Stack } from '@mui/material';

import { PageStub } from '@shared/ui/PageStub.component';
import { RouterButton } from '@shared/ui/RouterButton.component';

/** Временный UUID для навигации по заглушкам до появления API. */
const DEMO_AUCTION_UUID = '00000000-0000-4000-8000-000000000001';

export const AuctionsListPage = () => {
  return (
    <PageStub
      title="Аукционы"
      description="Список аукционов: фильтры, пагинация и данные появятся после подключения OpenAPI / MSW."
    >
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <RouterButton
          to="/auctions/$auctionUuid"
          params={{ auctionUuid: DEMO_AUCTION_UUID }}
          variant="contained"
        >
          Открыть демо-деталку
        </RouterButton>
      </Stack>
    </PageStub>
  );
};
