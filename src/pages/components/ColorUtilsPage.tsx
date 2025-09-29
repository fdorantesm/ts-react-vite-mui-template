import { Box, Typography, Grid, Paper, Stack } from '@mui/material';
import { useThemeParts } from '@/hooks/useThemeParts';
import { ComponentsLayout } from './ComponentsIndexPage';

export function ColorUtilsPage() {
  const { palette } = useThemeParts(['palette']);

  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Color Utils
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Utility components for color manipulation and display.
        </Typography>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Primary Colors
              </Typography>
              <Stack spacing={2}>
                <Box
                  sx={{
                    height: 40,
                    backgroundColor: palette.primary.main,
                    borderRadius: 1,
                    display: 'flex',
                    alignItems: 'center',
                    px: 2,
                    color: palette.primary.contrastText,
                  }}
                >
                  Primary Main
                </Box>
                <Box
                  sx={{
                    height: 40,
                    backgroundColor: palette.primary.light,
                    borderRadius: 1,
                    display: 'flex',
                    alignItems: 'center',
                    px: 2,
                    color: palette.primary.contrastText,
                  }}
                >
                  Primary Light
                </Box>
                <Box
                  sx={{
                    height: 40,
                    backgroundColor: palette.primary.dark,
                    borderRadius: 1,
                    display: 'flex',
                    alignItems: 'center',
                    px: 2,
                    color: palette.primary.contrastText,
                  }}
                >
                  Primary Dark
                </Box>
              </Stack>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Secondary Colors
              </Typography>
              <Stack spacing={2}>
                <Box
                  sx={{
                    height: 40,
                    backgroundColor: palette.secondary.main,
                    borderRadius: 1,
                    display: 'flex',
                    alignItems: 'center',
                    px: 2,
                    color: palette.secondary.contrastText,
                  }}
                >
                  Secondary Main
                </Box>
                <Box
                  sx={{
                    height: 40,
                    backgroundColor: palette.secondary.light,
                    borderRadius: 1,
                    display: 'flex',
                    alignItems: 'center',
                    px: 2,
                    color: palette.secondary.contrastText,
                  }}
                >
                  Secondary Light
                </Box>
                <Box
                  sx={{
                    height: 40,
                    backgroundColor: palette.secondary.dark,
                    borderRadius: 1,
                    display: 'flex',
                    alignItems: 'center',
                    px: 2,
                    color: palette.secondary.contrastText,
                  }}
                >
                  Secondary Dark
                </Box>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </ComponentsLayout>
  );
}
