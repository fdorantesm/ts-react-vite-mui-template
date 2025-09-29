import { Suspense, lazy } from 'react';
import { ComponentsLayout } from './ComponentsIndexPage';
import { Box, Typography, CircularProgress } from '@mui/material';

const WalktourView = lazy(() =>
  import('@/sections/_examples/extra/walktour-view').then((module) => ({
    default: module.WalktourView,
  }))
);

export function WalktourPage() {
  return (
    <ComponentsLayout>
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Walktour
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Interactive guided tours and onboarding experiences.
      </Typography>

      <Suspense
        fallback={
          <Box display="flex" justifyContent="center" p={3}>
            <CircularProgress />
          </Box>
        }
      >
        <WalktourView />
      </Suspense>
    </Box>
    </ComponentsLayout>
  );
}
