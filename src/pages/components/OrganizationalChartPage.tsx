import { Suspense, lazy } from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';

import { ComponentsLayout } from './ComponentsIndexPage';

const OrganizationalChartView = lazy(() =>
  import('@/sections/_examples/extra/organizational-chart-view').then((module) => ({
    default: module.default,
  }))
);

export function OrganizationalChartPage() {
  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Organizational Chart
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Interactive organizational chart for displaying hierarchical data.
        </Typography>

        <Suspense
          fallback={
            <Box display="flex" justifyContent="center" p={3}>
              <CircularProgress />
            </Box>
          }
        >
          <OrganizationalChartView />
        </Suspense>
      </Box>
    </ComponentsLayout>
  );
}
