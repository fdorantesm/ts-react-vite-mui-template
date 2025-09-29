import { Box, Typography, Breadcrumbs, Link, Paper, Stack, Chip } from '@mui/material';
import { Home, NavigateNext, Folder, InsertDriveFile } from '@mui/icons-material';

import { ComponentsLayout } from './ComponentsIndexPage';

export default function CustomBreadcrumbsPage() {
  return (
    <ComponentsLayout>
      <Box
        sx={{
          py: 5,
          bgcolor: 'background.neutral',
        }}
      >
        <Typography variant="h4" gutterBottom>
          Custom Breadcrumbs
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Enhanced breadcrumb navigation components with icons and custom styling.
        </Typography>

        <Stack spacing={3}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Basic Breadcrumbs
            </Typography>
            <Breadcrumbs aria-label="breadcrumb">
              <Link underline="hover" color="inherit" href="/">
                Home
              </Link>
              <Link underline="hover" color="inherit" href="/components">
                Components
              </Link>
              <Typography color="text.primary">Breadcrumbs</Typography>
            </Breadcrumbs>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              With Icons
            </Typography>
            <Breadcrumbs separator={<NavigateNext fontSize="small" />} aria-label="breadcrumb">
              <Link
                underline="hover"
                color="inherit"
                href="/"
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <Home sx={{ mr: 0.5 }} fontSize="inherit" />
                Home
              </Link>
              <Link
                underline="hover"
                color="inherit"
                href="/components"
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <Folder sx={{ mr: 0.5 }} fontSize="inherit" />
                Components
              </Link>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <InsertDriveFile sx={{ mr: 0.5 }} fontSize="inherit" />
                <Typography color="text.primary">Breadcrumbs</Typography>
              </Box>
            </Breadcrumbs>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              With Chips
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap">
              <Chip label="Home" clickable variant="outlined" />
              <NavigateNext fontSize="small" sx={{ alignSelf: 'center' }} />
              <Chip label="Components" clickable variant="outlined" />
              <NavigateNext fontSize="small" sx={{ alignSelf: 'center' }} />
              <Chip label="Breadcrumbs" variant="filled" />
            </Stack>
          </Paper>
        </Stack>
      </Box>
    </ComponentsLayout>
  );
}
