import type { JSX } from 'react';
import { lazy, Suspense } from 'react';
import { Box, CircularProgress } from '@mui/material';

import { ComponentsLayout } from './ComponentsIndexPage';

// Lazy load the component
const CarouselView = lazy(() => import('@/sections/_examples/extra/carousel-view'));

// ----------------------------------------------------------------------

export function CarouselPage(): JSX.Element {
  return (
    <ComponentsLayout>
      <Suspense
        fallback={
          <Box display="flex" justifyContent="center" alignItems="center" height="50vh">
            <CircularProgress />
          </Box>
        }
      >
        <CarouselView />
      </Suspense>
    </ComponentsLayout>
  );
}
