import { Box, Typography, Paper, Stack } from '@mui/material';
import { ComponentsLayout } from './ComponentsIndexPage';

export function TypographyPage() {
  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Typography
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Typography scales, weights, and styles following Material Design guidelines.
        </Typography>

        <Stack spacing={4}>
          {/* Headings */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Headings
            </Typography>
            <Stack spacing={2}>
              <Typography variant="h1">h1. Heading</Typography>
              <Typography variant="h2">h2. Heading</Typography>
              <Typography variant="h3">h3. Heading</Typography>
              <Typography variant="h4">h4. Heading</Typography>
              <Typography variant="h5">h5. Heading</Typography>
              <Typography variant="h6">h6. Heading</Typography>
            </Stack>
          </Paper>

          {/* Body Text */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Body Text
            </Typography>
            <Stack spacing={2}>
              <Typography variant="body1">
                body1. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis
                tenetur unde suscipit, quam beatae rerum inventore consectetur, neque doloribus,
                cupiditate numquam dignissimos laborum fugiat deleniti? Eum quasi quidem quibusdam.
              </Typography>
              <Typography variant="body2">
                body2. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis
                tenetur unde suscipit, quam beatae rerum inventore consectetur, neque doloribus,
                cupiditate numquam dignissimos laborum fugiat deleniti? Eum quasi quidem quibusdam.
              </Typography>
            </Stack>
          </Paper>

          {/* Display Text */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Display Text
            </Typography>
            <Stack spacing={2}>
              <Typography variant="subtitle1">
                subtitle1. Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              </Typography>
              <Typography variant="subtitle2">
                subtitle2. Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              </Typography>
              <Typography variant="caption" display="block">
                caption text
              </Typography>
              <Typography variant="overline" display="block">
                overline text
              </Typography>
            </Stack>
          </Paper>

          {/* Colors */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Colors
            </Typography>
            <Stack spacing={2}>
              <Typography variant="body1" color="primary">
                Primary color
              </Typography>
              <Typography variant="body1" color="secondary">
                Secondary color
              </Typography>
              <Typography variant="body1" color="success.main">
                Success color
              </Typography>
              <Typography variant="body1" color="warning.main">
                Warning color
              </Typography>
              <Typography variant="body1" color="error.main">
                Error color
              </Typography>
              <Typography variant="body1" color="info.main">
                Info color
              </Typography>
              <Typography variant="body1" color="text.primary">
                Primary text
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Secondary text
              </Typography>
              <Typography variant="body1" color="text.disabled">
                Disabled text
              </Typography>
            </Stack>
          </Paper>

          {/* Alignment */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Text Alignment
            </Typography>
            <Stack spacing={2}>
              <Typography variant="body1" textAlign="left">
                Left aligned text
              </Typography>
              <Typography variant="body1" textAlign="center">
                Center aligned text
              </Typography>
              <Typography variant="body1" textAlign="right">
                Right aligned text
              </Typography>
              <Typography variant="body1" textAlign="justify">
                Justified text. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos
                blanditiis tenetur unde suscipit, quam beatae rerum inventore consectetur, neque
                doloribus, cupiditate numquam dignissimos laborum fugiat deleniti? Eum quasi quidem
                quibusdam.
              </Typography>
            </Stack>
          </Paper>
        </Stack>
      </Box>
    </ComponentsLayout>
  );
}
