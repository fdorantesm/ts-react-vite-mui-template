import { Suspense, lazy } from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';

import { ComponentsLayout } from './ComponentsIndexPage';

const MultiLanguageView = lazy(() =>
  import('@/sections/_examples/extra/multi-language-view').then((module) => ({
    default: module.default,
  }))
);

export function MultiLanguagePage() {
  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Multi Language
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Internationalization (i18n) components for multiple language support.
        </Typography>

        <Suspense
          fallback={
            <Box display="flex" justifyContent="center" p={3}>
              <CircularProgress />
            </Box>
          }
        >
          <MultiLanguageView />
        </Suspense>
      </Box>
    </ComponentsLayout>
  );
}
