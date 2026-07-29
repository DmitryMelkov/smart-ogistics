import { Paper } from '@mui/material';
import { styled } from '@mui/material/styles';

export const AuctionCardRoot = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  border: `1px solid ${theme.palette.divider}`,
}));
