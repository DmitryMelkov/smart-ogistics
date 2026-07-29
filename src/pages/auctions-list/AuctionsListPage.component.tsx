import { getRouteApi } from '@tanstack/react-router';

import { AuctionsListWidget } from '@widgets/auctions-list/AuctionsList.component';

const routeApi = getRouteApi('/');

export const AuctionsListPage = () => {
  const search = routeApi.useSearch();
  return <AuctionsListWidget search={search} />;
};
