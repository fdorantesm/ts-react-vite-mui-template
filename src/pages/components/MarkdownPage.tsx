import type { JSX } from 'react';
import { lazy, Suspense } from 'react';
import { Box, CircularProgress } from '@mui/material';

import { ComponentsLayout } from './ComponentsIndexPage';

const MarkdownView = lazy(() => import('@/sections/_examples/extra/markdown-view'));

export function MarkdownPage(): JSX.Element {
  return (
    <ComponentsLayout>
      <Suspense
        fallback={
          <Box display="flex" justifyContent="center" alignItems="center" height="50vh">
            <CircularProgress />
          </Box>
        }
      >
        <MarkdownView />
      </Suspense>
    </ComponentsLayout>
  );
}
