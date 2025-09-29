import { Suspense, lazy } from 'react';
import { ComponentsLayout } from './ComponentsIndexPage';
import { Box, Typography, CircularProgress } from '@mui/material';

const ScrollView = lazy(() =>
  import('@/sections/_examples/extra/scroll-view').then((module) => ({
    default: module.default,
  }))
);

export function ScrollViewPage() {
  return (
    <ComponentsLayout>
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Scroll View
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Custom scrolling containers with enhanced behavior.
      </Typography>

      <Suspense
        fallback={
          <Box display="flex" justifyContent="center" p={3}>
            <CircularProgress />
          </Box>
        }
      >
        <ScrollView />
      </Suspense>
    </Box>
    </ComponentsLayout>
  );
}
