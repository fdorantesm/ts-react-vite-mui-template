import type { JSX } from 'react';
import { lazy, Suspense } from 'react';
import { Box, CircularProgress } from '@mui/material';

import { ComponentsLayout } from './ComponentsIndexPage';

// Lazy load the component
const AnimateView = lazy(() => import('@/sections/_examples/extra/animate-view'));

// ----------------------------------------------------------------------

export function AnimatePage(): JSX.Element {
  return (
    <ComponentsLayout>
      <Suspense
        fallback={
          <Box display="flex" justifyContent="center" alignItems="center" height="50vh">
            <CircularProgress />
          </Box>
        }
      >
        <AnimateView />
      </Suspense>
    </ComponentsLayout>
  );
}
