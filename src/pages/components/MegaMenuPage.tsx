import { Suspense, lazy } from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';

import { ComponentsLayout } from './ComponentsIndexPage';

const MegaMenuView = lazy(() =>
  import('@/sections/_examples/extra/mega-menu-view').then((module) => ({
    default: module.default,
  }))
);

export function MegaMenuPage() {
  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Mega Menu
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Large dropdown menu with multiple columns and rich content.
        </Typography>

        <Suspense
          fallback={
            <Box display="flex" justifyContent="center" p={3}>
              <CircularProgress />
            </Box>
          }
        >
          <MegaMenuView />
        </Suspense>
      </Box>
    </ComponentsLayout>
  );
}
