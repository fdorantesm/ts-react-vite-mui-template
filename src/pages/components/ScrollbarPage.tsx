import { Box, Typography, Paper } from '@mui/material';
import { ComponentsLayout } from './ComponentsIndexPage';

export function ScrollbarPage() {
  return (
    <ComponentsLayout>
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Scrollbar
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Custom scrollbar styling and behavior for improved user experience.
      </Typography>

      <Paper sx={{ p: 3, height: 400, overflow: 'auto' }}>
        <Typography variant="h6" gutterBottom>
          Scrollable Content
        </Typography>
        {Array.from({ length: 50 }, (_, i) => (
          <Typography key={i} variant="body2" sx={{ mb: 1 }}>
            Line {i + 1}: This is a sample line of content to demonstrate scrolling behavior.
          </Typography>
        ))}
      </Paper>
    </Box>
    </ComponentsLayout>
  );
}
