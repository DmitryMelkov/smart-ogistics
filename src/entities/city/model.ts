export type City = {
  id: string;
  name: string;
};

export const MOCK_CITIES: City[] = [
  { id: 'msk', name: 'Москва' },
  { id: 'spb', name: 'Санкт-Петербург' },
  { id: 'kzn', name: 'Казань' },
  { id: 'nsk', name: 'Новосибирск' },
  { id: 'ekb', name: 'Екатеринбург' },
  { id: 'nn', name: 'Нижний Новгород' },
  { id: 'rnd', name: 'Ростов-на-Дону' },
  { id: 'krd', name: 'Краснодар' },
];

export const getCityNames = (): string[] => MOCK_CITIES.map((city) => city.name);
