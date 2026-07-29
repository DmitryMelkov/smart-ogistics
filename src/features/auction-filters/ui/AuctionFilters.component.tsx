import {
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
} from '@mui/material';
import { useNavigate } from '@tanstack/react-router';

import { AUCTION_STATUS_LABELS, AUCTION_TYPE_LABELS } from '@entities/auction/lib/labels';
import type { AuctionStatus, AuctionType } from '@entities/auction/model';
import { getCityNames } from '@entities/city/model';
import type { AuctionListSearchParams } from '@features/auction-filters/model/searchParamsSchema';

type AuctionFiltersProps = {
  value: AuctionListSearchParams;
};

const auctionStatuses = Object.keys(AUCTION_STATUS_LABELS) as AuctionStatus[];
const auctionTypes = Object.keys(AUCTION_TYPE_LABELS) as AuctionType[];

export const AuctionFilters = ({ value }: AuctionFiltersProps) => {
  const navigate = useNavigate({ from: '/' });
  const cities = getCityNames();

  const patchSearch = (patch: Partial<AuctionListSearchParams>) => {
    void navigate({
      search: (prev) => ({
        ...prev,
        ...patch,
        page: patch.page ?? 1,
      }),
    });
  };

  return (
    <Stack spacing={2}>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} useFlexGap flexWrap="wrap">
        <TextField
          label="Номер груза"
          size="small"
          value={value.cargo_num ?? ''}
          onChange={(event) => {
            patchSearch({ cargo_num: event.target.value || undefined });
          }}
          sx={{ minWidth: 180 }}
        />
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Статус</InputLabel>
          <Select
            label="Статус"
            value={value.status ?? ''}
            onChange={(event) => {
              const next = event.target.value;
              patchSearch({ status: next ? (next as AuctionStatus) : undefined });
            }}
          >
            <MenuItem value="">Все</MenuItem>
            {auctionStatuses.map((status) => (
              <MenuItem key={status} value={status}>
                {AUCTION_STATUS_LABELS[status]}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Тип аукциона</InputLabel>
          <Select
            label="Тип аукциона"
            value={value.auc_type ?? ''}
            onChange={(event) => {
              const next = event.target.value;
              patchSearch({ auc_type: next ? (next as AuctionType) : undefined });
            }}
          >
            <MenuItem value="">Все</MenuItem>
            {auctionTypes.map((type) => (
              <MenuItem key={type} value={type}>
                {AUCTION_TYPE_LABELS[type]}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Город погрузки</InputLabel>
          <Select
            label="Город погрузки"
            value={value.load_city ?? ''}
            onChange={(event) => {
              patchSearch({ load_city: event.target.value || undefined });
            }}
          >
            <MenuItem value="">Все</MenuItem>
            {cities.map((city) => (
              <MenuItem key={city} value={city}>
                {city}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Город выгрузки</InputLabel>
          <Select
            label="Город выгрузки"
            value={value.unload_city ?? ''}
            onChange={(event) => {
              patchSearch({ unload_city: event.target.value || undefined });
            }}
          >
            <MenuItem value="">Все</MenuItem>
            {cities.map((city) => (
              <MenuItem key={city} value={city}>
                {city}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} useFlexGap flexWrap="wrap">
        <TextField
          label="Погрузка от"
          type="date"
          size="small"
          InputLabelProps={{ shrink: true }}
          value={value.load_date_from ?? ''}
          onChange={(event) => {
            patchSearch({ load_date_from: event.target.value || undefined });
          }}
        />
        <TextField
          label="Погрузка до"
          type="date"
          size="small"
          InputLabelProps={{ shrink: true }}
          value={value.load_date_to ?? ''}
          onChange={(event) => {
            patchSearch({ load_date_to: event.target.value || undefined });
          }}
        />
        <TextField
          label="Цена от"
          type="number"
          size="small"
          value={value.price_from ?? ''}
          onChange={(event) => {
            patchSearch({
              price_from: event.target.value ? Number(event.target.value) : undefined,
            });
          }}
          sx={{ width: 140 }}
        />
        <TextField
          label="Цена до"
          type="number"
          size="small"
          value={value.price_to ?? ''}
          onChange={(event) => {
            patchSearch({
              price_to: event.target.value ? Number(event.target.value) : undefined,
            });
          }}
          sx={{ width: 140 }}
        />
        <FormControlLabel
          control={
            <Switch
              checked={Boolean(value.is_available)}
              onChange={(event) => {
                patchSearch({ is_available: event.target.checked ? true : undefined });
              }}
            />
          }
          label="Доступен"
        />
        <FormControlLabel
          control={
            <Switch
              checked={Boolean(value.is_bidder)}
              onChange={(event) => {
                patchSearch({ is_bidder: event.target.checked ? true : undefined });
              }}
            />
          }
          label="Я участник"
        />
      </Stack>
    </Stack>
  );
};
