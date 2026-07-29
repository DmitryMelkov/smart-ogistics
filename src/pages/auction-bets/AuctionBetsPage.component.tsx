import { useParams } from '@tanstack/react-router';

import { AuctionBetsWidget } from '@widgets/auction-bets/AuctionBets.component';

export const AuctionBetsPage = () => {
  const { auctionUuid } = useParams({ from: '/auctions/$auctionUuid/bets' });
  return <AuctionBetsWidget auctionUuid={auctionUuid} />;
};
