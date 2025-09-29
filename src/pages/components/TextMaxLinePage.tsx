import { Suspense, lazy } from 'react';
import { ComponentsLayout } from './ComponentsIndexPage';
import { Box, Typography, CircularProgress } from '@mui/material';

const TextMaxLineView = lazy(() =>
  import('@/sections/_examples/extra/text-max-line-view').then((module) => ({
    default: module.default,
  }))
);

export function TextMaxLinePage() {
  return (
    <ComponentsLayout>
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Text Max Line
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Text components with line clamping and overflow handling.
      </Typography>

      <Suspense
        fallback={
          <Box display="flex" justifyContent="center" p={3}>
            <CircularProgress />
          </Box>
        }
      >
        <TextMaxLineView />
      </Suspense>
    </Box>
    </ComponentsLayout>
  );
}
