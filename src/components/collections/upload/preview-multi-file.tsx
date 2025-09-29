import { AnimatePresence } from 'motion/react';

import Box from '@mui/material/Box';
import { alpha } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';
import CloseIcon from '@mui/icons-material/Close';

import { fData } from 'src/utils';

import FileThumbnail, { fileData } from '../file-thumbnail';

// ----------------------------------------------------------------------

import type { SxProps } from '@mui/material/styles';

interface MultiFilePreviewProps {
  thumbnail?: boolean;
  files?: (File | string)[];
  onRemove?: (file: File | string) => void;
  sx?: SxProps;
}
// removed stray brace

export default function MultiFilePreview({
  thumbnail,
  files,
  onRemove,
  sx,
}: MultiFilePreviewProps) {
  return (
    <AnimatePresence initial={false}>
      {files?.map((file) => {
        const { key, name = '', size = 0 } = fileData(file as File);

        const isNotFormatFile = typeof file === 'string';

        if (thumbnail) {
          return (
            <Box
              key={key}
              sx={{
                m: 0.5,
                width: 80,
                height: 80,
                borderRadius: 1.25,
                overflow: 'hidden',
                position: 'relative',
                border: (theme: Theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.16)}`,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                ...sx,
              }}
            >
              <FileThumbnail
                tooltip
                imageView
                file={file as File}
                sx={{ position: 'absolute' }}
                imgSx={{ position: 'absolute' }}
              />

              {onRemove && (
                <IconButton
                  size="small"
                  onClick={() => onRemove(file)}
                  sx={{
                    p: 0.5,
                    top: 4,
                    right: 4,
                    position: 'absolute',
                    color: 'common.white',
                    bgcolor: (theme) => alpha(theme.palette.grey[900], 0.48),
                    '&:hover': {
                      bgcolor: (theme: Theme) => alpha(theme.palette.grey[900], 0.72),
                    },
                  }}
                >
                  <CloseIcon sx={{ width: 14, height: 14 }} />
                </IconButton>
              )}
            </Box>
          );
        }

        return (
          <Box
            key={key}
            sx={{
              my: 1,
              py: 1,
              px: 1.5,
              borderRadius: 1,
              border: (theme: Theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.16)}`,
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              ...sx,
            }}
          >
            <FileThumbnail file={file as File} />

            <ListItemText
              primary={isNotFormatFile ? file : name}
              secondary={isNotFormatFile ? '' : fData(typeof size === 'number' ? size : 0)}
              secondaryTypographyProps={{
                component: 'span',
                typography: 'caption',
              }}
            />

            {onRemove && (
              <IconButton size="small" onClick={() => onRemove(file)}>
                <CloseIcon sx={{ width: 16, height: 16 }} />
              </IconButton>
            )}
          </Box>
        );
      })}
    </AnimatePresence>
  );
}
