import { createTheme } from '@mui/material/styles';

import { APP_COLORS } from '@/shared/theme/colors';

import '@fontsource/inter/300.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/700.css';

export type ThemeMode = 'light' | 'dark';

export const createMuiTheme = (mode: ThemeMode) => {
  const isLight = mode === 'light';

  const backgroundDefault = isLight
    ? APP_COLORS.backgroundDefault
    : APP_COLORS.backgroundDefaultDark;
  const backgroundPaper = isLight ? APP_COLORS.backgroundPaper : APP_COLORS.backgroundPaperDark;

  return createTheme({
    palette: {
      mode,
      primary: {
        main: APP_COLORS.accentBlue,
        contrastText: APP_COLORS.white,
      },
      success: {
        main: APP_COLORS.successMain,
      },
      warning: {
        main: APP_COLORS.warningMain,
      },
      error: {
        main: APP_COLORS.errorMain,
      },
      background: {
        default: backgroundDefault,
        paper: backgroundPaper,
      },
      text: {
        primary: isLight ? APP_COLORS.textPrimary : APP_COLORS.textOnDark,
        secondary: isLight ? APP_COLORS.textSecondary : APP_COLORS.textSecondaryOnDark,
      },
      divider: isLight ? APP_COLORS.dividerLight : APP_COLORS.dividerDark,
    },
    typography: {
      fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
    },
    shape: {
      borderRadius: 8,
    },
    components: {
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
      },
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: backgroundDefault,
          },
        },
      },
    },
  });
};
