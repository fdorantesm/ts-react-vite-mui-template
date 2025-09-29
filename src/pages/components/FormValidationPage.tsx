import { Suspense, lazy } from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';

import { ComponentsLayout } from './ComponentsIndexPage';

const FormValidationView = lazy(() =>
  import('@/sections/_examples/extra/form-validation-view').then((module) => ({
    default: module.default,
  }))
);

export function FormValidationPage() {
  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Form Validation
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Advanced form validation patterns and user input handling.
        </Typography>

        <Suspense
          fallback={
            <Box display="flex" justifyContent="center" p={3}>
              <CircularProgress />
            </Box>
          }
        >
          <FormValidationView />
        </Suspense>
      </Box>
    </ComponentsLayout>
  );
}
