import { alpha, styled } from '@mui/material/styles';
import Box from '@mui/material/Box';

// ----------------------------------------------------------------------

export const StyledRootScrollbar = styled(Box)(() => ({
  flexGrow: 1,
  height: '100%',
  overflow: 'hidden',
}));

export const StyledScrollbar = styled(Box)(({ theme }) => ({
  maxHeight: '100%',
  overflow: 'auto',
  /* Native scrollbar styling */
  '&::-webkit-scrollbar': {
    width: 8,
    height: 8,
  },
  '&::-webkit-scrollbar-thumb': {
    borderRadius: 8,
    backgroundColor: alpha(theme.palette.grey[600], 0.48),
  },
  '&::-webkit-scrollbar-track': {
    backgroundColor: 'transparent',
  },
}));
