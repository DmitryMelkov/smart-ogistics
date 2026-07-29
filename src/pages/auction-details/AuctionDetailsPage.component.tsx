import { useParams } from '@tanstack/react-router';

import { AuctionDetailsWidget } from '@widgets/auction-details/AuctionDetails.component';

export const AuctionDetailsPage = () => {
  const { auctionUuid } = useParams({ from: '/auctions/$auctionUuid' });
  return <AuctionDetailsWidget auctionUuid={auctionUuid} />;
};
