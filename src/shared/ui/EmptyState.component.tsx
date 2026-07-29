import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import { Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';

type EmptyStateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
};

export const EmptyState = ({ title, description, action }: EmptyStateProps) => {
  return (
    <Stack
      spacing={1.5}
      alignItems="center"
      textAlign="center"
      py={6}
      px={2}
      color="text.secondary"
    >
      <InboxOutlinedIcon sx={{ fontSize: 40 }} color="disabled" />
      <Typography variant="h6" color="text.primary">
        {title}
      </Typography>
      {description ? <Typography variant="body2">{description}</Typography> : null}
      {action}
    </Stack>
  );
};
