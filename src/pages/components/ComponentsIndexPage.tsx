import type { JSX, ReactNode } from 'react';
import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Stack,
  Chip,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  ListSubheader,
  Divider,
  IconButton,
  useTheme,
  useMediaQuery,
  AppBar,
  Toolbar
} from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';

const drawerWidth = 280;

// Componentes organizados por categorías para la sidebar
const sidebarItems = [
  {
    category: 'Foundation',
    items: [
      { name: 'Icons', path: '/components/icons' },
      { name: 'Typography', path: '/components/typography' },
      { name: 'Color Utils', path: '/components/color-utils' }
    ]
  },
  {
    category: 'Navigation',
    items: [
      { name: 'Breadcrumbs', path: '/components/breadcrumbs' },
      { name: 'Navigation Bar', path: '/components/navigation-bar' },
      { name: 'Nav Section', path: '/components/nav-section' },
      { name: 'Mega Menu', path: '/components/mega-menu' }
    ]
  },
  {
    category: 'Data Display',
    items: [
      { name: 'Table', path: '/components/table' },
      { name: 'Label', path: '/components/label' },
      { name: 'Image', path: '/components/image' },
      { name: 'Lightbox', path: '/components/lightbox' },
      { name: 'Carousel', path: '/components/carousel' },
      { name: 'Chart', path: '/components/chart' },
      { name: 'Organizational Chart', path: '/components/organizational-chart' },
      { name: 'File Thumbnail', path: '/components/file-thumbnail' }
    ]
  },
  {
    category: 'Inputs',
    items: [
      { name: 'Upload', path: '/components/upload' },
      { name: 'Editor', path: '/components/editor' },
      { name: 'Form Validation', path: '/components/form-validation' },
      { name: 'Country Select', path: '/components/country-select' },
      { name: 'Date Range Picker', path: '/components/custom-date-range-picker' }
    ]
  },
  {
    category: 'Feedback',
    items: [
      { name: 'Snackbar', path: '/components/snackbar' },
      { name: 'Loading Screen', path: '/components/loading-screen' },
      { name: 'Empty Content', path: '/components/empty-content' },
      { name: 'Progress Bar', path: '/components/progress-bar' }
    ]
  },
  {
    category: 'Utils',
    items: [
      { name: 'Animate', path: '/components/animate' },
      { name: 'Scroll Progress', path: '/components/scroll-progress' },
      { name: 'Scrollbar', path: '/components/scrollbar' },
      { name: 'Text Max Line', path: '/components/text-max-line' },
      { name: 'Markdown', path: '/components/markdown' },
      { name: 'Walktour', path: '/components/walktour' }
    ]
  },
  {
    category: 'Layout',
    items: [
      { name: 'Custom Dialog', path: '/components/custom-dialog' },
      { name: 'Custom Popover', path: '/components/custom-popover' },
      { name: 'Settings', path: '/components/settings' }
    ]
  },
  {
    category: 'Other',
    items: [
      { name: 'Map', path: '/components/map' },
      { name: 'Logo', path: '/components/logo' },
      { name: 'Multi Language', path: '/components/multi-language' },
      { name: 'Copy to Clipboard', path: '/components/copy-to-clipboard' },
      { name: 'Search Not Found', path: '/components/search-not-found' },
      { name: 'SVG Color', path: '/components/svg-color' }
    ]
  }
];

const componentRoutes = [
  // Foundation
  { name: 'Icons', path: '/components/icons', description: 'Iconify icons with extensive icon library support', category: 'Foundation' },
  { name: 'Typography', path: '/components/typography', description: 'Text styles, headings, and typography system', category: 'Foundation' },
  { name: 'Color Utils', path: '/components/color-utils', description: 'Color manipulation and palette utilities', category: 'Foundation' },

  // Navigation
  { name: 'Breadcrumbs', path: '/components/breadcrumbs', description: 'Enhanced navigation breadcrumbs with icons', category: 'Navigation' },
  { name: 'Navigation Bar', path: '/components/navigation-bar', description: 'Top navigation bar with menus and actions', category: 'Navigation' },
  { name: 'Nav Section', path: '/components/nav-section', description: 'Collapsible navigation sections with hierarchy', category: 'Navigation' },
  { name: 'Mega Menu', path: '/components/mega-menu', description: 'Large dropdown menus with multiple columns', category: 'Navigation' },

  // Data Display
  { name: 'Table', path: '/components/table', description: 'Advanced data tables with sorting and pagination', category: 'Data Display' },
  { name: 'Label', path: '/components/label', description: 'Colored labels and badges for status indication', category: 'Data Display' },
  { name: 'Image', path: '/components/image', description: 'Enhanced image component with lazy loading', category: 'Data Display' },
  { name: 'Lightbox', path: '/components/lightbox', description: 'Image and video lightbox with gallery support', category: 'Data Display' },
  { name: 'Carousel', path: '/components/carousel', description: 'Image and content carousels with navigation', category: 'Data Display' },
  { name: 'Chart', path: '/components/chart', description: 'Interactive charts and graphs using ApexCharts', category: 'Data Display' },
  { name: 'Organizational Chart', path: '/components/organizational-chart', description: 'Hierarchical organizational structure visualization', category: 'Data Display' },
  { name: 'File Thumbnail', path: '/components/file-thumbnail', description: 'File type icons and preview thumbnails', category: 'Data Display' },

  // Inputs
  { name: 'Upload', path: '/components/upload', description: 'File upload with drag & drop and preview', category: 'Inputs' },
  { name: 'Editor', path: '/components/editor', description: 'Rich text editor with formatting tools', category: 'Inputs' },
  { name: 'Form Validation', path: '/components/form-validation', description: 'Form validation with React Hook Form and Yup', category: 'Inputs' },
  { name: 'Country Select', path: '/components/country-select', description: 'Country selection with flags and search', category: 'Inputs' },
  { name: 'Date Range Picker', path: '/components/custom-date-range-picker', description: 'Advanced date range selection component', category: 'Inputs' },

  // Feedback
  { name: 'Snackbar', path: '/components/snackbar', description: 'Toast notifications and alert messages', category: 'Feedback' },
  { name: 'Loading Screen', path: '/components/loading-screen', description: 'Loading states and progress indicators', category: 'Feedback' },
  { name: 'Empty Content', path: '/components/empty-content', description: 'Empty state illustrations and messages', category: 'Feedback' },
  { name: 'Progress Bar', path: '/components/progress-bar', description: 'Linear and circular progress indicators', category: 'Feedback' },

  // Utils
  { name: 'Animate', path: '/components/animate', description: 'CSS and JavaScript animations using Framer Motion', category: 'Utils' },
  { name: 'Scroll Progress', path: '/components/scroll-progress', description: 'Page scroll progress indicator', category: 'Utils' },
  { name: 'Scrollbar', path: '/components/scrollbar', description: 'Custom styled scrollbars for different platforms', category: 'Utils' },
  { name: 'Text Max Line', path: '/components/text-max-line', description: 'Text truncation with ellipsis after max lines', category: 'Utils' },
  { name: 'Markdown', path: '/components/markdown', description: 'Markdown rendering with syntax highlighting', category: 'Utils' },
  { name: 'Walktour', path: '/components/walktour', description: 'Interactive guided tours and onboarding', category: 'Utils' },

  // Layout
  { name: 'Custom Dialog', path: '/components/custom-dialog', description: 'Enhanced dialog modals with animations', category: 'Layout' },
  { name: 'Custom Popover', path: '/components/custom-popover', description: 'Customizable popover and dropdown components', category: 'Layout' },
  { name: 'Settings', path: '/components/settings', description: 'Application settings and preferences panel', category: 'Layout' },

  // Other
  { name: 'Map', path: '/components/map', description: 'Interactive maps with markers and controls', category: 'Other' },
  { name: 'Logo', path: '/components/logo', description: 'Application logo with different variants', category: 'Other' },
  { name: 'Multi Language', path: '/components/multi-language', description: 'Internationalization and language switching', category: 'Other' },
  { name: 'Copy to Clipboard', path: '/components/copy-to-clipboard', description: 'Copy text to clipboard with feedback', category: 'Other' },
  { name: 'Search Not Found', path: '/components/search-not-found', description: 'Empty search results state', category: 'Other' },
  { name: 'SVG Color', path: '/components/svg-color', description: 'SVG icon color customization utility', category: 'Other' }
];

const categoryColors: Record<string, 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'default'> = {
  Foundation: 'primary',
  Navigation: 'secondary',
  'Data Display': 'info',
  Inputs: 'warning',
  Feedback: 'error',
  Utils: 'success',
  Layout: 'secondary',
  Other: 'default',
};

// Layout compartido para todas las páginas de componentes
interface ComponentsLayoutProps {
  children: ReactNode;
}

export function ComponentsLayout({ children }: ComponentsLayoutProps): JSX.Element {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Componente Sidebar
  const SidebarContent = () => (
    <Box sx={{ overflow: 'auto', height: '100%' }}>
      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="h6" noWrap>
          Components
        </Typography>
      </Box>

      <List>
        <ListItemButton
          component={RouterLink}
          to="/components"
          selected={location.pathname === '/components'}
          sx={{ mb: 1 }}
        >
          <ListItemText primary="Overview" />
        </ListItemButton>

        {sidebarItems.map((section) => (
          <Box key={section.category}>
            <ListSubheader component="div" sx={{ bgcolor: 'transparent', fontWeight: 600 }}>
              {section.category}
            </ListSubheader>
            {section.items.map((item) => (
              <ListItemButton
                key={item.path}
                component={RouterLink}
                to={item.path}
                selected={location.pathname === item.path}
                sx={{ pl: 3 }}
              >
                <ListItemText primary={item.name} />
              </ListItemButton>
            ))}
            <Divider sx={{ my: 1 }} />
          </Box>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Mobile AppBar */}
      {isMobile && (
        <AppBar
          position="fixed"
          sx={{
            zIndex: theme.zIndex.drawer + 1,
            display: { md: 'none' }
          }}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap component="div">
              Components
            </Typography>
          </Toolbar>
        </AppBar>
      )}

      {/* Sidebar */}
      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        {/* Mobile drawer */}
        <Drawer
          variant="temporary"
          anchor="left"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              top: isMobile ? 64 : 0
            },
          }}
        >
          <SidebarContent />
        </Drawer>

        {/* Desktop drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              position: 'relative',
              height: '100vh',
              borderRight: 1,
              borderColor: 'divider'
            },
          }}
          open
        >
          <SidebarContent />
        </Drawer>
      </Box>

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          mt: { xs: 8, md: 0 },
          minHeight: '100vh',
          bgcolor: 'background.default'
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

export function ComponentsIndexPage(): JSX.Element {
  const categorizedComponents = componentRoutes.reduce((acc, component) => {
    if (!acc[component.category]) {
      acc[component.category] = [];
    }
    acc[component.category].push(component);
    return acc;
  }, {} as Record<string, typeof componentRoutes>);

  return (
    <ComponentsLayout>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Stack spacing={4}>
          <Box>
            <Typography variant="h3" component="h1" gutterBottom>
              Component Library
            </Typography>
            <Typography variant="h6" color="text.secondary" paragraph>
              A comprehensive collection of React components built with Material-UI v7, TypeScript, and modern design patterns.
            </Typography>
          </Box>

          {Object.entries(categorizedComponents).map(([category, components]) => (
            <Box key={category}>
              <Box display="flex" alignItems="center" gap={2} mb={3}>
                <Typography variant="h5" component="h2">
                  {category}
                </Typography>
                <Chip
                  label={`${components.length} components`}
                  color={categoryColors[category] || 'default'}
                  size="small"
                  variant="outlined"
                />
              </Box>

              <Grid container spacing={3}>
                {components.map((component) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={component.name}>
                    <Card
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        transition: 'all 0.2s ease-in-out',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: (theme) => theme.shadows[8],
                        }
                      }}
                    >
                      <CardContent sx={{ flexGrow: 1 }}>
                        <Stack spacing={2}>
                          <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                            <Typography variant="h6" component="h3">
                              {component.name}
                            </Typography>
                            <Chip
                              label={component.category}
                              color={categoryColors[component.category] || 'default'}
                              size="small"
                              variant="filled"
                            />
                          </Box>

                          <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
                            {component.description}
                          </Typography>

                          <Button
                            component={RouterLink}
                            to={component.path}
                            variant="outlined"
                            size="small"
                            sx={{ mt: 'auto' }}
                          >
                            View Component
                          </Button>
                        </Stack>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          ))}

          <Box sx={{ mt: 6, p: 4, bgcolor: 'background.paper', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="h6" gutterBottom>
              🚀 Getting Started
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              All components are built with TypeScript and Material-UI v7. They support theming,
              dark mode, and are fully accessible following WCAG guidelines.
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Check out the source code in the <code>src/components</code> directory and explore
              live examples for each component to understand their usage and customization options.
            </Typography>
          </Box>
        </Stack>
      </Container>
    </ComponentsLayout>
  );
}
