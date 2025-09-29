import { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  TextField,
  Paper,
} from '@mui/material';

import { ComponentsLayout } from './ComponentsIndexPage';

export function CustomDialogPage() {
  const [basicOpen, setBasicOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');

  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Custom Dialog
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Enhanced dialog components with custom styling and functionality.
        </Typography>

        <Paper sx={{ p: 3 }}>
          <Stack spacing={2} direction="row" flexWrap="wrap">
            <Button variant="contained" onClick={() => setBasicOpen(true)}>
              Open Basic Dialog
            </Button>

            <Button variant="outlined" onClick={() => setFormOpen(true)}>
              Open Form Dialog
            </Button>
          </Stack>
        </Paper>

        {/* Basic Dialog */}
        <Dialog open={basicOpen} onClose={() => setBasicOpen(false)}>
          <DialogTitle>Basic Dialog</DialogTitle>
          <DialogContent>
            <Typography>
              This is a basic dialog with custom styling. It can contain any content and provides a
              clean, modern interface for user interactions.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setBasicOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={() => setBasicOpen(false)}>
              Confirm
            </Button>
          </DialogActions>
        </Dialog>

        {/* Form Dialog */}
        <Dialog open={formOpen} onClose={() => setFormOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Form Dialog</DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <TextField
                label="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                fullWidth
                variant="outlined"
              />
              <TextField label="Email" type="email" fullWidth variant="outlined" />
              <TextField label="Message" multiline rows={4} fullWidth variant="outlined" />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setFormOpen(false)}>Cancel</Button>
            <Button
              variant="contained"
              onClick={() => {
                setFormOpen(false);
                setName('');
              }}
            >
              Submit
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ComponentsLayout>
  );
}
