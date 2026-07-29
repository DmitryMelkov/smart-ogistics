import type { AuctionDetail, AuctionListItem } from '@entities/auction/model';
import type { Bet } from '@entities/bet/model';

const toListItem = (auction: AuctionDetail): AuctionListItem => ({
  uuid: auction.uuid,
  cargoNum: auction.cargoNum,
  aucType: auction.aucType,
  status: auction.status,
  tradingStatus: auction.tradingStatus,
  loadCity: auction.loadCity,
  unloadCity: auction.unloadCity,
  loadDate: auction.loadDate,
  unloadDate: auction.unloadDate,
  cargoName: auction.cargoName,
  cargoWeightTons: auction.cargoWeightTons,
  cargoVolumeM3: auction.cargoVolumeM3,
  bodyType: auction.bodyType,
  currentPrice: auction.currentPrice,
  pricePerKm: auction.pricePerKm,
  betStep: auction.betStep,
  hasMyBet: auction.hasMyBet,
  isAvailable: auction.isAvailable,
  isBidder: auction.isBidder,
});

const createDetail = (
  item: AuctionListItem,
  extras: Omit<AuctionDetail, keyof AuctionListItem>,
): AuctionDetail => ({
  ...item,
  ...extras,
});

const baseList: AuctionListItem[] = [
  {
    uuid: '00000000-0000-4000-8000-000000000001',
    cargoNum: 'CRG-1001',
    aucType: 'Down',
    status: 'active',
    tradingStatus: 'leading',
    loadCity: 'Москва',
    unloadCity: 'Казань',
    loadDate: '2026-08-01',
    unloadDate: '2026-08-02',
    cargoName: 'Сборный груз',
    cargoWeightTons: 12.5,
    cargoVolumeM3: 40,
    bodyType: 'тент',
    currentPrice: 85000,
    pricePerKm: 95,
    betStep: 1000,
    hasMyBet: true,
    isAvailable: true,
    isBidder: true,
  },
  {
    uuid: '00000000-0000-4000-8000-000000000002',
    cargoNum: 'CRG-1002',
    aucType: 'Up',
    status: 'active',
    tradingStatus: 'losing',
    loadCity: 'Санкт-Петербург',
    unloadCity: 'Москва',
    loadDate: '2026-08-03',
    unloadDate: '2026-08-04',
    cargoName: 'Паллеты',
    cargoWeightTons: 8,
    cargoVolumeM3: 28,
    bodyType: 'реф',
    currentPrice: 62000,
    pricePerKm: 80,
    betStep: 500,
    hasMyBet: true,
    isAvailable: true,
    isBidder: true,
  },
  {
    uuid: '00000000-0000-4000-8000-000000000003',
    cargoNum: 'CRG-1003',
    aucType: 'FixPrice',
    status: 'waiting',
    tradingStatus: 'none',
    loadCity: 'Екатеринбург',
    unloadCity: 'Новосибирск',
    loadDate: '2026-08-05',
    unloadDate: '2026-08-07',
    cargoName: 'Оборудование',
    cargoWeightTons: 18,
    cargoVolumeM3: 55,
    bodyType: 'бортовой',
    currentPrice: 140000,
    pricePerKm: 110,
    betStep: 2000,
    hasMyBet: false,
    isAvailable: true,
    isBidder: false,
  },
  {
    uuid: '00000000-0000-4000-8000-000000000004',
    cargoNum: 'CRG-1004',
    aucType: 'Request',
    status: 'finished',
    tradingStatus: 'winner',
    loadCity: 'Краснодар',
    unloadCity: 'Ростов-на-Дону',
    loadDate: '2026-07-20',
    unloadDate: '2026-07-21',
    cargoName: 'Продукты',
    cargoWeightTons: 6,
    cargoVolumeM3: 18,
    bodyType: 'реф',
    currentPrice: 31000,
    pricePerKm: 70,
    betStep: 500,
    hasMyBet: true,
    isAvailable: false,
    isBidder: true,
  },
  {
    uuid: '00000000-0000-4000-8000-000000000005',
    cargoNum: 'CRG-1005',
    aucType: 'Down',
    status: 'active',
    tradingStatus: 'none',
    loadCity: 'Нижний Новгород',
    unloadCity: 'Москва',
    loadDate: '2026-08-10',
    unloadDate: '2026-08-11',
    cargoName: 'Металлопрокат',
    cargoWeightTons: 22,
    cargoVolumeM3: 12,
    bodyType: 'открытый',
    currentPrice: 99000,
    pricePerKm: 88,
    betStep: 1000,
    hasMyBet: false,
    isAvailable: true,
    isBidder: false,
  },
];

const auctions: AuctionDetail[] = baseList.map((item, index) =>
  createDetail(item, {
    organizerName: `Организатор ${index + 1}`,
    contactName: index % 2 === 0 ? 'Иван Петров' : null,
    contactPhone: index % 2 === 0 ? `+7 900 000-00-0${index}` : null,
    points: [
      {
        id: `${item.uuid}-load`,
        type: 'load',
        city: item.loadCity,
        address: index === 2 ? null : `ул. Погрузки, ${index + 1}`,
        dateFrom: item.loadDate,
        dateTo: item.loadDate,
      },
      {
        id: `${item.uuid}-unload`,
        type: 'unload',
        city: item.unloadCity,
        address: index === 2 ? null : `ул. Выгрузки, ${index + 1}`,
        dateFrom: item.unloadDate,
        dateTo: item.unloadDate,
      },
    ],
    vehicleRequirements: 'Еврофура 82–90 м³, гидроборт желателен',
    paymentTerms: 'Оплата по оригиналам, 10 банковских дней',
    availablePrice: item.currentPrice - item.betStep,
    minPrice: Math.max(item.currentPrice - item.betStep * 20, item.betStep),
    maxPrice: item.aucType === 'Up' ? item.currentPrice + item.betStep * 20 : item.currentPrice,
    myBetPrice: item.hasMyBet ? item.currentPrice : null,
    canSetBet: item.status === 'active' && item.isAvailable,
    hideBetsHistory: index === 2,
    hidePointsAddressAndContacts: index === 2,
    noViewCargoPrice: false,
  }),
);

let bets: Bet[] = [
  {
    id: 'bet-1',
    auctionUuid: baseList[0].uuid,
    priceWithVat: 85000,
    priceWithoutVat: 70833,
    carrierName: 'Мой перевозчик',
    rank: 1,
    isWinner: false,
    isCancelled: false,
    cancelReason: null,
    isMine: true,
    createdAt: '2026-07-28T10:00:00.000Z',
  },
  {
    id: 'bet-2',
    auctionUuid: baseList[0].uuid,
    priceWithVat: 87000,
    priceWithoutVat: 72500,
    carrierName: 'ТрансЛайн',
    rank: 2,
    isWinner: false,
    isCancelled: false,
    cancelReason: null,
    isMine: false,
    createdAt: '2026-07-28T09:30:00.000Z',
  },
  {
    id: 'bet-3',
    auctionUuid: baseList[1].uuid,
    priceWithVat: 64000,
    priceWithoutVat: 53333,
    carrierName: 'Мой перевозчик',
    rank: 2,
    isWinner: false,
    isCancelled: false,
    cancelReason: null,
    isMine: true,
    createdAt: '2026-07-28T11:00:00.000Z',
  },
  {
    id: 'bet-4',
    auctionUuid: baseList[1].uuid,
    priceWithVat: 62000,
    priceWithoutVat: 51667,
    carrierName: 'СеверЛогистик',
    rank: 1,
    isWinner: false,
    isCancelled: true,
    cancelReason: 'Отозвана участником',
    isMine: false,
    createdAt: '2026-07-28T08:00:00.000Z',
  },
  {
    id: 'bet-5',
    auctionUuid: baseList[3].uuid,
    priceWithVat: 31000,
    priceWithoutVat: 25833,
    carrierName: 'Мой перевозчик',
    rank: 1,
    isWinner: true,
    isCancelled: false,
    cancelReason: null,
    isMine: true,
    createdAt: '2026-07-19T12:00:00.000Z',
  },
];

const delay = async (ms = 350) => {
  await new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

export const mockDb = {
  async listAuctions() {
    await delay();
    return auctions.map(toListItem);
  },

  async getAuction(auctionUuid: string) {
    await delay();
    const auction = auctions.find((item) => item.uuid === auctionUuid);
    if (!auction) {
      throw new Error('Auction not found');
    }
    return structuredClone(auction);
  },

  async getBets(auctionUuid: string) {
    await delay();
    const auction = auctions.find((item) => item.uuid === auctionUuid);
    if (!auction) {
      throw new Error('Auction not found');
    }

    const items = bets
      .filter((bet) => bet.auctionUuid === auctionUuid)
      .map((bet) => structuredClone(bet))
      .sort((a, b) => a.rank - b.rank);

    return {
      items: auction.hideBetsHistory ? [] : items,
      participantsCount: new Set(items.map((bet) => bet.carrierName)).size,
      hideBetsHistory: auction.hideBetsHistory,
    };
  },

  async placeBet(auctionUuid: string, price: number) {
    await delay(500);
    const auction = auctions.find((item) => item.uuid === auctionUuid);
    if (!auction) {
      throw new Error('Auction not found');
    }
    if (!auction.canSetBet) {
      throw new Error('Betting is not allowed');
    }
    if (auction.minPrice != null && price < auction.minPrice) {
      const error = new Error('Validation failed') as Error & { status: number };
      error.status = 422;
      throw error;
    }
    if (auction.maxPrice != null && price > auction.maxPrice) {
      const error = new Error('Validation failed') as Error & { status: number };
      error.status = 422;
      throw error;
    }

    auction.currentPrice = price;
    auction.availablePrice = Math.max(price - auction.betStep, auction.minPrice ?? auction.betStep);
    auction.hasMyBet = true;
    auction.myBetPrice = price;
    auction.isBidder = true;
    auction.tradingStatus = 'leading';

    bets = bets.filter((bet) => !(bet.auctionUuid === auctionUuid && bet.isMine));
    const others = bets.filter((bet) => bet.auctionUuid === auctionUuid && !bet.isCancelled);
    bets.push({
      id: `bet-${Date.now()}`,
      auctionUuid,
      priceWithVat: price,
      priceWithoutVat: Math.round(price / 1.2),
      carrierName: 'Мой перевозчик',
      rank: 1,
      isWinner: false,
      isCancelled: false,
      cancelReason: null,
      isMine: true,
      createdAt: new Date().toISOString(),
    });

    others.forEach((bet) => {
      bet.rank += 1;
      bet.isWinner = false;
    });

    return structuredClone(auction);
  },
};
