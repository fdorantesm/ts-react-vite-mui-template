import type { JSX } from 'react';
import { lazy, Suspense } from 'react';
import { Box, CircularProgress } from '@mui/material';

import { ComponentsLayout } from './ComponentsIndexPage';

const SnackbarView = lazy(() => import('@/sections/_examples/extra/snackbar-view'));

export function SnackbarPage(): JSX.Element {
  return (
    <ComponentsLayout>
      <Suspense
        fallback={
          <Box display="flex" justifyContent="center" alignItems="center" height="50vh">
            <CircularProgress />
          </Box>
        }
      >
        <SnackbarView />
      </Suspense>
    </ComponentsLayout>
  );
}
