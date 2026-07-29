import { useParams } from '@tanstack/react-router';

import { PlaceBetForm } from '@features/place-bet/ui/PlaceBetForm.component';

export const AuctionPlaceBetPage = () => {
  const { auctionUuid } = useParams({ from: '/auctions/$auctionUuid/bet' });
  return <PlaceBetForm auctionUuid={auctionUuid} />;
};
