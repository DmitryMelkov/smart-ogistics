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
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { useNavigate } from '@tanstack/react-router';
import dayjs from 'dayjs';

import {
  AUCTION_STATUS_LABELS,
  AUCTION_TYPE_LABELS,
  FILTERABLE_AUCTION_STATUSES,
  FILTERABLE_AUCTION_TYPES,
} from '@entities/auction/lib/labels';
import { getCityNames } from '@entities/city/model';
import type { AuctionListSearchParams } from '@features/auction-filters/model/searchParamsSchema';

type AuctionFiltersProps = {
  value: AuctionListSearchParams;
};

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
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Статус аукциона</InputLabel>
          <Select
            label="Статус аукциона"
            value={value.status ?? ''}
            onChange={(event) => {
              const next = event.target.value;
              patchSearch({
                status: next ? (next as (typeof FILTERABLE_AUCTION_STATUSES)[number]) : undefined,
              });
            }}
          >
            <MenuItem value="">Все</MenuItem>
            {FILTERABLE_AUCTION_STATUSES.map((status) => (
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
              patchSearch({
                auc_type: next ? (next as (typeof FILTERABLE_AUCTION_TYPES)[number]) : undefined,
              });
            }}
          >
            <MenuItem value="">Все</MenuItem>
            {FILTERABLE_AUCTION_TYPES.map((type) => (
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
        <DatePicker
          label="Погрузка от"
          value={value.load_date_from ? dayjs(value.load_date_from) : null}
          onChange={(next) => {
            patchSearch({
              load_date_from: next?.isValid() ? next.format('YYYY-MM-DD') : undefined,
            });
          }}
          slotProps={{
            textField: { size: 'small', sx: { minWidth: 180 } },
          }}
        />
        <DatePicker
          label="Погрузка до"
          value={value.load_date_to ? dayjs(value.load_date_to) : null}
          onChange={(next) => {
            patchSearch({
              load_date_to: next?.isValid() ? next.format('YYYY-MM-DD') : undefined,
            });
          }}
          slotProps={{
            textField: { size: 'small', sx: { minWidth: 180 } },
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
