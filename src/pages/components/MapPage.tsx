import type { JSX } from 'react';
import { lazy, Suspense } from 'react';
import { Box, CircularProgress } from '@mui/material';

import { ComponentsLayout } from './ComponentsIndexPage';

// Lazy load the component
const MapView = lazy(() => import('@/sections/_examples/extra/map-view'));

export function MapPage() {
  return (
    <ComponentsLayout>
      <Suspense
        fallback={
          <Box display="flex" justifyContent="center" alignItems="center" height="50vh">
            <CircularProgress />
          </Box>
        }
      >
        <MapView />
      </Suspense>
    </ComponentsLayout>
  );
}
