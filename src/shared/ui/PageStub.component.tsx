import { Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';

type PageStubProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

export const PageStub = ({ title, description, children }: PageStubProps) => {
  return (
    <Stack spacing={2}>
      <Typography variant="h4" component="h1" fontWeight={700}>
        {title}
      </Typography>
      <Typography color="text.secondary">{description}</Typography>
      {children}
    </Stack>
  );
};
