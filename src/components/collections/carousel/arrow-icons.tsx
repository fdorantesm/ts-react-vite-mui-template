import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import type { SvgIconProps } from '@mui/material/SvgIcon';

// ----------------------------------------------------------------------

export interface ArrowIconProps extends SvgIconProps {
  isRTL?: boolean;
}

export function LeftIcon({ isRTL, sx, ...other }: ArrowIconProps) {
  return (
    <ArrowForwardIosIcon
      sx={{
        transform: 'scaleX(-1)',
        ...(isRTL && {
          transform: 'scaleX(1)',
        }),
        ...sx,
      }}
      {...other}
    />
  );
}

export function RightIcon({ isRTL, sx, ...other }: ArrowIconProps) {
  return (
    <ArrowForwardIosIcon
      sx={{
        ...(isRTL && {
          transform: 'scaleX(-1)',
        }),
        ...sx,
      }}
      {...other}
    />
  );
}
