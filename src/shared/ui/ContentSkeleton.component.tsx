import { Skeleton, Stack } from '@mui/material';

type ContentSkeletonProps = {
  rows?: number;
};

export const ContentSkeleton = ({ rows = 4 }: ContentSkeletonProps) => {
  return (
    <Stack spacing={2}>
      {Array.from({ length: rows }, (_, index) => (
        <Skeleton key={index} variant="rounded" height={index === 0 ? 56 : 120} />
      ))}
    </Stack>
  );
};
