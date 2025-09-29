import { Box, Typography, Paper, Stack, LinearProgress, CircularProgress } from '@mui/material';
import { ComponentsLayout } from './ComponentsIndexPage';

export function ProgressBarPage() {
  return (
    <ComponentsLayout>
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Progress Bar
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Custom progress bars and indicators with various styles and animations.
      </Typography>

      <Stack spacing={4}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Linear Progress Bars
          </Typography>
          <Stack spacing={3}>
            <Box>
              <Typography variant="body2" gutterBottom>
                Default Progress
              </Typography>
              <LinearProgress variant="determinate" value={30} />
            </Box>
            <Box>
              <Typography variant="body2" gutterBottom>
                Success Progress (75%)
              </Typography>
              <LinearProgress variant="determinate" value={75} color="success" />
            </Box>
            <Box>
              <Typography variant="body2" gutterBottom>
                Warning Progress (45%)
              </Typography>
              <LinearProgress variant="determinate" value={45} color="warning" />
            </Box>
            <Box>
              <Typography variant="body2" gutterBottom>
                Error Progress (90%)
              </Typography>
              <LinearProgress variant="determinate" value={90} color="error" />
            </Box>
          </Stack>
        </Paper>

        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Circular Progress
          </Typography>
          <Stack direction="row" spacing={4} alignItems="center">
            <Box textAlign="center">
              <CircularProgress variant="determinate" value={25} />
              <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                25%
              </Typography>
            </Box>
            <Box textAlign="center">
              <CircularProgress variant="determinate" value={50} color="secondary" />
              <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                50%
              </Typography>
            </Box>
            <Box textAlign="center">
              <CircularProgress variant="determinate" value={75} color="success" />
              <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                75%
              </Typography>
            </Box>
            <Box textAlign="center">
              <CircularProgress variant="determinate" value={100} color="error" />
              <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                100%
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Stack>
    </Box>
    </ComponentsLayout>
  );
}
