import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router';

import { AppShell } from '@app/layout/AppShell.component';
import { parseAuctionListSearch } from '@features/auction-filters/model/searchParamsSchema';
import { AuctionBetsPage } from '@pages/auction-bets/AuctionBetsPage.component';
import { AuctionDetailsPage } from '@pages/auction-details/AuctionDetailsPage.component';
import { AuctionPlaceBetPage } from '@pages/auction-place-bet/AuctionPlaceBetPage.component';
import { AuctionsListPage } from '@pages/auctions-list/AuctionsListPage.component';

const rootRoute = createRootRoute({
  component: AppShell,
});

const auctionsListRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  validateSearch: (search) => parseAuctionListSearch(search),
  component: AuctionsListPage,
});

const auctionDetailsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/auctions/$auctionUuid',
  component: AuctionDetailsPage,
});

const auctionBetsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/auctions/$auctionUuid/bets',
  component: AuctionBetsPage,
});

const auctionPlaceBetRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/auctions/$auctionUuid/bet',
  component: AuctionPlaceBetPage,
});

const routeTree = rootRoute.addChildren([
  auctionsListRoute,
  auctionDetailsRoute,
  auctionBetsRoute,
  auctionPlaceBetRoute,
]);

export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
