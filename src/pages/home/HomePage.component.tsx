import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import { Box, IconButton, Stack, Typography } from '@mui/material';

import { useUiStore } from '@/shared/lib/uiStore';

export const HomePage = () => {
  const themeMode = useUiStore((state) => state.themeMode);
  const toggleThemeMode = useUiStore((state) => state.toggleThemeMode);

  return (
    <Box
      component="main"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
      }}
    >
      <Stack spacing={2} alignItems="center" maxWidth={480} textAlign="center">
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="h4" component="h1" fontWeight={700}>
            Smart Logistics
          </Typography>
          <IconButton
            aria-label="Переключить тему"
            onClick={toggleThemeMode}
            color="primary"
            size="small"
          >
            {themeMode === 'light' ? <DarkModeOutlinedIcon /> : <LightModeOutlinedIcon />}
          </IconButton>
        </Stack>
        <Typography color="text.secondary">
          Каркас SPA для грузовых аукционов. Бизнес-логика будет добавлена на следующих шагах.
        </Typography>
      </Stack>
    </Box>
  );
};
