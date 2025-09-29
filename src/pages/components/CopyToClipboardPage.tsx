import { Suspense, lazy } from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';

import { ComponentsLayout } from './ComponentsIndexPage';

const CopyToClipboardView = lazy(() =>
  import('@/sections/_examples/extra/copy-to-clipboard-view').then((module) => ({
    default: module.default,
  }))
);

export default function CopyToClipboardPage() {
  return (
    <ComponentsLayout>
      <Box
        sx={{
          py: 5,
          bgcolor: 'background.neutral',
        }}
      >
        <Typography variant="h4" gutterBottom>
          Copy to Clipboard
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Component for copying text to clipboard with user feedback.
        </Typography>

        <Suspense
          fallback={
            <Box display="flex" justifyContent="center" p={3}>
              <CircularProgress />
            </Box>
          }
        >
          <CopyToClipboardView />
        </Suspense>
      </Box>
    </ComponentsLayout>
  );
}
