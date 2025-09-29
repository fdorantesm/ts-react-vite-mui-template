import type { JSX } from 'react';
import { lazy, Suspense } from 'react';
import { Box, CircularProgress } from '@mui/material';

import { ComponentsLayout } from './ComponentsIndexPage';

const LightboxView = lazy(() => import('@/sections/_examples/extra/lightbox-view'));

export function LightboxPage(): JSX.Element {
  return (
    <ComponentsLayout>
      <Suspense
        fallback={
          <Box display="flex" justifyContent="center" alignItems="center" height="50vh">
            <CircularProgress />
          </Box>
        }
      >
        <LightboxView />
      </Suspense>
    </ComponentsLayout>
  );
}
