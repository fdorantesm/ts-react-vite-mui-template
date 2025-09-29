import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import DownloadIcon from '@mui/icons-material/Download';

// ----------------------------------------------------------------------

interface DownloadButtonProps {
  onDownload: () => void;
}

export default function DownloadButton({ onDownload }: DownloadButtonProps) {
  const theme = useTheme();

  return (
    <IconButton
      onClick={onDownload}
      sx={{
        p: 0,
        top: 0,
        right: 0,
        width: 1,
        height: 1,
        zIndex: 9,
        opacity: 0,
        position: 'absolute',
        borderRadius: 'unset',
        justifyContent: 'center',
        bgcolor: 'grey.800',
        color: 'common.white',
        transition: theme.transitions.create(['opacity']),

        '&:hover': {
          opacity: 1,
          backgroundColor: theme.palette.grey[900],
          backdropFilter: 'blur(6px)',
        },
      }}
    >
      <DownloadIcon sx={{ width: 24, height: 24 }} />
    </IconButton>
  );
}
