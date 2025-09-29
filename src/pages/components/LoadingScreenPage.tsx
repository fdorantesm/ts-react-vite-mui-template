import { Box, Typography } from '@mui/material';
import { ComponentsLayout } from './ComponentsIndexPage';

export function LoadingScreenPage() {
  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Loading Screen
        </Typography>
        <Typography variant="body1">Different types of loading indicators and screens.</Typography>
      </Box>
    </ComponentsLayout>
  );
}
