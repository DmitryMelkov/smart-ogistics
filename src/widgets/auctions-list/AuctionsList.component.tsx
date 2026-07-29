import { Pagination, Stack, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';

import { auctionKeys, fetchAuctionList } from '@entities/auction/api/auctionApi';
import { AuctionFilters } from '@features/auction-filters/ui/AuctionFilters.component';
import {
  toAuctionListQuery,
  type AuctionListSearchParams,
} from '@features/auction-filters/model/searchParamsSchema';
import { ContentSkeleton } from '@shared/ui/ContentSkeleton.component';
import { EmptyState } from '@shared/ui/EmptyState.component';
import { ErrorState } from '@shared/ui/ErrorState.component';
import { AuctionCard } from '@widgets/auction-card/AuctionCard.component';

type AuctionsListWidgetProps = {
  search: AuctionListSearchParams;
};

export const AuctionsListWidget = ({ search }: AuctionsListWidgetProps) => {
  const navigate = useNavigate({ from: '/' });
  const query = toAuctionListQuery(search);
  const listQuery = useQuery({
    queryKey: auctionKeys.list(query),
    queryFn: () => fetchAuctionList(query),
  });

  const totalPages = listQuery.data
    ? Math.max(1, Math.ceil(listQuery.data.total / listQuery.data.pageSize))
    : 1;

  return (
    <Stack spacing={3}>
      <Stack spacing={1}>
        <Typography variant="h4" component="h1" fontWeight={700}>
          Аукционы
        </Typography>
        <Typography color="text.secondary">
          Черновые данные до OpenAPI. Фильтры синхронизированы с URL.
        </Typography>
      </Stack>

      <AuctionFilters value={search} />

      {listQuery.isLoading ? <ContentSkeleton rows={5} /> : null}

      {listQuery.isError ? (
        <ErrorState
          description="Не удалось загрузить список аукционов."
          onRetry={() => {
            void listQuery.refetch();
          }}
        />
      ) : null}

      {listQuery.data && listQuery.data.items.length === 0 ? (
        <EmptyState
          title="Ничего не найдено"
          description="Измените фильтры или сбросьте параметры поиска."
        />
      ) : null}

      {listQuery.data && listQuery.data.items.length > 0 ? (
        <Stack spacing={2}>
          {listQuery.data.items.map((auction) => (
            <AuctionCard key={auction.uuid} auction={auction} />
          ))}
          <Pagination
            page={search.page}
            count={totalPages}
            color="primary"
            onChange={(_event, page) => {
              void navigate({
                search: (prev) => ({
                  ...prev,
                  page,
                }),
              });
            }}
          />
        </Stack>
      ) : null}
    </Stack>
  );
};
