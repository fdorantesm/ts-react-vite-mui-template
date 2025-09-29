import { Box, Typography, Paper, Stack, Button } from '@mui/material';
import { InboxOutlined, SearchOff, CloudOff, FolderOpen } from '@mui/icons-material';

import { ComponentsLayout } from './ComponentsIndexPage';

export function EmptyContentPage() {
  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Empty Content
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Empty state illustrations and messages for better user experience.
        </Typography>

        <Stack spacing={4}>
          <Paper sx={{ p: 4, textAlign: 'center' }}>
            <InboxOutlined sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              No items found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              There are no items in your inbox yet. Start by creating your first item.
            </Typography>
            <Button variant="contained">Create Item</Button>
          </Paper>

          <Paper sx={{ p: 4, textAlign: 'center' }}>
            <SearchOff sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              No search results
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              We couldn't find any results for your search. Try adjusting your search terms.
            </Typography>
            <Button variant="outlined">Clear Search</Button>
          </Paper>

          <Paper sx={{ p: 4, textAlign: 'center' }}>
            <FolderOpen sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              Empty folder
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              This folder is empty. Upload files or create new content to get started.
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center">
              <Button variant="contained">Upload Files</Button>
              <Button variant="outlined">Create Folder</Button>
            </Stack>
          </Paper>

          <Paper sx={{ p: 4, textAlign: 'center' }}>
            <CloudOff sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              Connection lost
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Unable to connect to the server. Please check your internet connection.
            </Typography>
            <Button variant="contained" color="error">
              Retry Connection
            </Button>
          </Paper>
        </Stack>
      </Box>
    </ComponentsLayout>
  );
}
