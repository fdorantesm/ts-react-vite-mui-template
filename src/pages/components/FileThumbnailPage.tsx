import { Box, Typography, Paper, Grid, Stack } from '@mui/material';
import {
  InsertDriveFile,
  Image,
  VideoFile,
  AudioFile,
  PictureAsPdf,
  Description,
  Archive,
  Code,
} from '@mui/icons-material';

import { ComponentsLayout } from './ComponentsIndexPage';

const fileTypes = [
  { icon: InsertDriveFile, name: 'Document', ext: 'DOC', color: '#1976d2' },
  { icon: Image, name: 'Image', ext: 'JPG', color: '#2e7d32' },
  { icon: VideoFile, name: 'Video', ext: 'MP4', color: '#ed6c02' },
  { icon: AudioFile, name: 'Audio', ext: 'MP3', color: '#9c27b0' },
  { icon: PictureAsPdf, name: 'PDF', ext: 'PDF', color: '#d32f2f' },
  { icon: Description, name: 'Text', ext: 'TXT', color: '#424242' },
  { icon: Archive, name: 'Archive', ext: 'ZIP', color: '#795548' },
  { icon: Code, name: 'Code', ext: 'JS', color: '#ff5722' },
];

export function FileThumbnailPage() {
  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          File Thumbnail
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          File type thumbnails and preview components for different file formats.
        </Typography>

        <Paper sx={{ p: 3 }}>
          <Grid container spacing={3}>
            {fileTypes.map((file) => {
              const IconComponent = file.icon;
              return (
                <Grid size={{ xs: 6, sm: 4, md: 3 }} key={file.name}>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      p: 3,
                      borderRadius: 2,
                      border: '2px dashed',
                      borderColor: 'divider',
                      transition: 'all 0.2s',
                      '&:hover': {
                        borderColor: file.color,
                        backgroundColor: 'action.hover',
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 60,
                        height: 60,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: 1,
                        backgroundColor: file.color,
                        color: 'white',
                        mb: 2,
                      }}
                    >
                      <IconComponent sx={{ fontSize: 32 }} />
                    </Box>
                    <Stack alignItems="center" spacing={0.5}>
                      <Typography variant="body2" fontWeight="bold">
                        {file.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        .{file.ext}
                      </Typography>
                    </Stack>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </Paper>
      </Box>
    </ComponentsLayout>
  );
}
