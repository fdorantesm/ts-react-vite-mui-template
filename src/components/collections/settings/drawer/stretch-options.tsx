import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import ButtonBase from '@mui/material/ButtonBase';

import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

// ----------------------------------------------------------------------

interface StretchOptionsProps {
  value: boolean;
  onChange: () => void;
}

export default function StretchOptions({ value, onChange }: StretchOptionsProps) {
  return (
    <ButtonBase
      onClick={onChange}
      sx={{
        width: 1,
        height: 80,
        borderRadius: 1,
        color: 'text.disabled',
        border: (theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.08)}`,
        ...(value && {
          bgcolor: 'background.paper',
          color: (theme) => theme.palette.primary.main,
          boxShadow: (theme) =>
            `-24px 8px 24px -4px ${alpha(
              theme.palette.mode === 'light' ? theme.palette.grey[500] : theme.palette.common.black,
              0.08
            )}`,
        }),
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          width: 0.24,
          transition: (theme) => theme.transitions.create(['width']),
          ...(value && {
            width: 0.5,
          }),
        }}
      >
        {value ? (
          <ArrowBackIosIcon sx={{ width: 16, height: 16 }} />
        ) : (
          <ArrowForwardIosIcon sx={{ width: 16, height: 16 }} />
        )}

        <Box sx={{ flexGrow: 1, borderBottom: `dashed 1.5px currentcolor` }} />

        {value ? (
          <ArrowForwardIosIcon sx={{ width: 16, height: 16 }} />
        ) : (
          <ArrowBackIosIcon sx={{ width: 16, height: 16 }} />
        )}
      </Stack>
    </ButtonBase>
  );
}
