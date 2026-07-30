export type Bet = {
  id: number;
  auctionId: number;
  auctionUuid: string;
  priceWithVat: number;
  priceNoVat: number;
  organizationName: string;
  organizationId: number;
  place: number | null;
  isWin: boolean;
  isRejected: boolean;
  isCounter: boolean;
  cancelReason: string;
  isMine: boolean;
  createdAt: string;
  contactName: string;
  contactPhone: string;
};

export type BetsResult = {
  items: Bet[];
  participantsCount: number;
  hideBetsHistory: boolean;
};
