import { Suspense, lazy } from 'react';
import { ComponentsLayout } from './ComponentsIndexPage';
import { Box, Typography, CircularProgress } from '@mui/material';

const ScrollProgressView = lazy(() =>
  import('@/sections/_examples/extra/scroll-progress-view').then((module) => ({
    default: module.default,
  }))
);

export function ScrollProgressPage() {
  return (
    <ComponentsLayout>
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Scroll Progress
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Visual indicators showing page scroll progress.
      </Typography>

      <Suspense
        fallback={
          <Box display="flex" justifyContent="center" p={3}>
            <CircularProgress />
          </Box>
        }
      >
        <ScrollProgressView />
      </Suspense>
    </Box>
    </ComponentsLayout>
  );
}
