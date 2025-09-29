import { Box, Typography } from '@mui/material';
import { ComponentsLayout } from './ComponentsIndexPage';

export function NavBasicPage() {
  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          NavBasic
        </Typography>
        <Typography variant="body1">
          Coming soon...
        </Typography>
      </Box>
    </ComponentsLayout>
  );
}
