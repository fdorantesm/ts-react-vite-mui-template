import { Box, Typography, Grid, Paper, Stack, IconButton, Chip } from '@mui/material';
import { ComponentsLayout } from './ComponentsIndexPage';
import {
  Home,
  Settings,
  Favorite,
  Star,
  Search,
  Menu,
  Close,
  Add,
  Remove,
  Edit,
  Delete,
  Visibility,
  VisibilityOff,
  CloudUpload,
  CloudDownload,
  Share,
  BookmarkBorder,
  ThumbUp,
  ThumbDown,
  Email,
  Phone,
  LocationOn,
  AccessTime,
} from '@mui/icons-material';

const iconCategories = [
  {
    name: 'Actions',
    icons: [
      { icon: Add, name: 'Add' },
      { icon: Remove, name: 'Remove' },
      { icon: Edit, name: 'Edit' },
      { icon: Delete, name: 'Delete' },
      { icon: Search, name: 'Search' },
      { icon: Share, name: 'Share' },
    ],
  },
  {
    name: 'Navigation',
    icons: [
      { icon: Home, name: 'Home' },
      { icon: Menu, name: 'Menu' },
      { icon: Close, name: 'Close' },
      { icon: Settings, name: 'Settings' },
    ],
  },
  {
    name: 'Social',
    icons: [
      { icon: Favorite, name: 'Favorite' },
      { icon: Star, name: 'Star' },
      { icon: ThumbUp, name: 'ThumbUp' },
      { icon: ThumbDown, name: 'ThumbDown' },
      { icon: BookmarkBorder, name: 'Bookmark' },
    ],
  },
  {
    name: 'Communication',
    icons: [
      { icon: Email, name: 'Email' },
      { icon: Phone, name: 'Phone' },
      { icon: LocationOn, name: 'Location' },
      { icon: AccessTime, name: 'Time' },
    ],
  },
  {
    name: 'File',
    icons: [
      { icon: CloudUpload, name: 'Upload' },
      { icon: CloudDownload, name: 'Download' },
      { icon: Visibility, name: 'Visibility' },
      { icon: VisibilityOff, name: 'VisibilityOff' },
    ],
  },
];

export function IconsPage() {
  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Icons
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Material-UI icons with various categories and styles. All icons are from Material Icons.
        </Typography>

        <Stack spacing={4}>
          {iconCategories.map((category) => (
            <Paper key={category.name} sx={{ p: 3 }}>
              <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography variant="h6">{category.name}</Typography>
                <Chip label={`${category.icons.length} icons`} size="small" variant="outlined" />
              </Box>

              <Grid container spacing={2}>
                {category.icons.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <Grid size={{ xs: 6, sm: 4, md: 3, lg: 2 }} key={item.name}>
                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          p: 2,
                          borderRadius: 1,
                          border: '1px solid',
                          borderColor: 'divider',
                          transition: 'all 0.2s',
                          '&:hover': {
                            borderColor: 'primary.main',
                            backgroundColor: 'action.hover',
                          },
                        }}
                      >
                        <IconButton color="primary" size="large">
                          <IconComponent />
                        </IconButton>
                        <Typography variant="caption" textAlign="center" sx={{ mt: 1 }}>
                          {item.name}
                        </Typography>
                      </Box>
                    </Grid>
                  );
                })}
              </Grid>
            </Paper>
          ))}
        </Stack>
      </Box>
    </ComponentsLayout>
  );
}
