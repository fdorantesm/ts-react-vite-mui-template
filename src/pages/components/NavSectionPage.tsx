import { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Divider,
} from '@mui/material';
import { ComponentsLayout } from './ComponentsIndexPage';
import {
  Home,
  Dashboard,
  Person,
  Settings,
  ExpandLess,
  ExpandMore,
  Folder,
  InsertDriveFile,
  Star,
  Email,
} from '@mui/icons-material';

export function NavSectionPage() {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (item: string) => {
    setOpenItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Nav Section
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Sidebar navigation components with nested items and collapsible sections.
        </Typography>

        <Paper sx={{ p: 3, maxWidth: 300 }}>
          <List component="nav">
            <ListItemButton>
              <ListItemIcon>
                <Home />
              </ListItemIcon>
              <ListItemText primary="Home" />
            </ListItemButton>

            <ListItemButton>
              <ListItemIcon>
                <Dashboard />
              </ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItemButton>

            <Divider />

            <ListItemButton onClick={() => toggleItem('users')}>
              <ListItemIcon>
                <Person />
              </ListItemIcon>
              <ListItemText primary="Users" />
              {openItems.includes('users') ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
            <Collapse in={openItems.includes('users')} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemIcon>
                    <Star />
                  </ListItemIcon>
                  <ListItemText primary="All Users" />
                </ListItemButton>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemIcon>
                    <Email />
                  </ListItemIcon>
                  <ListItemText primary="User Groups" />
                </ListItemButton>
              </List>
            </Collapse>

            <ListItemButton onClick={() => toggleItem('files')}>
              <ListItemIcon>
                <Folder />
              </ListItemIcon>
              <ListItemText primary="Files" />
              {openItems.includes('files') ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
            <Collapse in={openItems.includes('files')} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemIcon>
                    <InsertDriveFile />
                  </ListItemIcon>
                  <ListItemText primary="Documents" />
                </ListItemButton>
                <ListItemButton sx={{ pl: 4 }}>
                  <ListItemIcon>
                    <InsertDriveFile />
                  </ListItemIcon>
                  <ListItemText primary="Images" />
                </ListItemButton>
              </List>
            </Collapse>

            <Divider />

            <ListItemButton>
              <ListItemIcon>
                <Settings />
              </ListItemIcon>
              <ListItemText primary="Settings" />
            </ListItemButton>
          </List>
        </Paper>
      </Box>
    </ComponentsLayout>
  );
}
