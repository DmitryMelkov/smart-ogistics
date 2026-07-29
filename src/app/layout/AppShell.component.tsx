import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import {
  AppBar,
  Box,
  Container,
  IconButton,
  Link as MuiLink,
  Toolbar,
  Typography,
} from '@mui/material';
import { Link, Outlet } from '@tanstack/react-router';

import { APP_NAME } from '@shared/config';
import { useUiStore } from '@shared/lib/uiStore';

export const AppShell = () => {
  const themeMode = useUiStore((state) => state.themeMode);
  const toggleThemeMode = useUiStore((state) => state.toggleThemeMode);

  return (
    <Box minHeight="100vh" display="flex" flexDirection="column">
      <AppBar position="sticky" color="inherit" elevation={0}>
        <Toolbar
          sx={{
            gap: 2,
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          <Box flexGrow={1}>
            <MuiLink component={Link} to="/" underline="none" color="inherit">
              <Typography variant="h6" component="span" fontWeight={700}>
                {APP_NAME}
              </Typography>
            </MuiLink>
          </Box>
          <IconButton
            aria-label="Переключить тему"
            onClick={toggleThemeMode}
            color="primary"
            size="small"
          >
            {themeMode === 'light' ? <DarkModeOutlinedIcon /> : <LightModeOutlinedIcon />}
          </IconButton>
        </Toolbar>
      </AppBar>
      <Container component="main" maxWidth="lg" sx={{ py: { xs: 2, md: 3 }, flex: 1 }}>
        <Outlet />
      </Container>
    </Box>
  );
};
