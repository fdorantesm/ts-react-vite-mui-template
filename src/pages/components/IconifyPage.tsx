import { Box, Typography } from '@mui/material';
import { ComponentsLayout } from './ComponentsIndexPage';

export function IconifyPage() {
  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Iconify
        </Typography>
        <Typography variant="body1">
          Coming soon...
        </Typography>
      </Box>
    </ComponentsLayout>
  );
}
