export type Bet = {
  id: string;
  auctionUuid: string;
  priceWithVat: number;
  priceWithoutVat: number;
  carrierName: string;
  rank: number;
  isWinner: boolean;
  isCancelled: boolean;
  cancelReason: string | null;
  isMine: boolean;
  createdAt: string;
};

export type BetsResult = {
  items: Bet[];
  participantsCount: number;
  hideBetsHistory: boolean;
};
