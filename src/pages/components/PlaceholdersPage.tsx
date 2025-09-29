import { Box, Typography } from '@mui/material';
import { ComponentsLayout } from './ComponentsIndexPage';

export function PlaceholdersPage() {
  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Placeholders
        </Typography>
        <Typography variant="body1">
          Coming soon...
        </Typography>
      </Box>
    </ComponentsLayout>
  );
}
