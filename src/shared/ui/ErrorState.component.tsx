import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { Button, Stack, Typography } from '@mui/material';

type ErrorStateProps = {
  title?: string;
  description?: string;
  onRetry?: () => void;
};

export const ErrorState = ({
  title = 'Не удалось загрузить данные',
  description = 'Попробуйте обновить страницу или повторить запрос.',
  onRetry,
}: ErrorStateProps) => {
  return (
    <Stack spacing={1.5} alignItems="center" textAlign="center" py={6} px={2}>
      <ErrorOutlineIcon color="error" sx={{ fontSize: 40 }} />
      <Typography variant="h6">{title}</Typography>
      <Typography variant="body2" color="text.secondary">
        {description}
      </Typography>
      {onRetry ? (
        <Button variant="outlined" onClick={onRetry}>
          Повторить
        </Button>
      ) : null}
    </Stack>
  );
};
