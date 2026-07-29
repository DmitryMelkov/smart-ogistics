import { CssBaseline, ThemeProvider } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { SnackbarProvider } from 'notistack';
import { useMemo, type PropsWithChildren } from 'react';

import { useUiStore } from '@/shared/lib/uiStore';
import { createMuiTheme } from '@/shared/theme/muiTheme';

import 'dayjs/locale/ru';

export const AppThemeProvider = ({ children }: PropsWithChildren) => {
  const themeMode = useUiStore((state) => state.themeMode);
  const theme = useMemo(() => createMuiTheme(themeMode), [themeMode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="ru">
        <SnackbarProvider maxSnack={3} autoHideDuration={4000}>
          {children}
        </SnackbarProvider>
      </LocalizationProvider>
    </ThemeProvider>
  );
};
