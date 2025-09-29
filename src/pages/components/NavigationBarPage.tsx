import { Suspense, lazy } from 'react';
import { ComponentsLayout } from './ComponentsIndexPage';
import { Box, Typography, CircularProgress } from '@mui/material';

const NavigationBarView = lazy(() =>
  import('@/sections/_examples/extra/navigation-bar-view').then((module) => ({
    default: module.default,
  }))
);

export function NavigationBarPage() {
  return (
    <ComponentsLayout>
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Navigation Bar
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Top navigation bar components with menus and actions.
      </Typography>

      <Suspense
        fallback={
          <Box display="flex" justifyContent="center" p={3}>
            <CircularProgress />
          </Box>
        }
      >
        <NavigationBarView />
      </Suspense>
    </Box>
    </ComponentsLayout>
  );
}
