import { RouterProvider } from '@tanstack/react-router';

import { AppQueryProvider } from '@/app/providers/AppQueryProvider.component';
import { AppThemeProvider } from '@/app/providers/AppThemeProvider.component';
import { router } from '@/app/router';

export const App = () => {
  return (
    <AppQueryProvider>
      <AppThemeProvider>
        <RouterProvider router={router} />
      </AppThemeProvider>
    </AppQueryProvider>
  );
};
