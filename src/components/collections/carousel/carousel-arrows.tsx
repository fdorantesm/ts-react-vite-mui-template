import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import { alpha, styled } from '@mui/material/styles';
import type { IconButtonProps } from '@mui/material/IconButton';
import type { StackProps } from '@mui/material/Stack';

import { LeftIcon, RightIcon } from './arrow-icons';

// ----------------------------------------------------------------------

interface StyledIconButtonProps extends IconButtonProps {
  filled?: boolean;
  shape?: 'rounded' | 'circular';
  hasChild?: boolean;
}

const StyledIconButton = styled(IconButton, {
  shouldForwardProp: (prop) => prop !== 'filled' && prop !== 'hasChild' && prop !== 'shape',
})<StyledIconButtonProps>(({ filled, shape, hasChild, theme }) => ({
  color: 'inherit',
  transition: theme.transitions.create('all', {
    duration: theme.transitions.duration.shorter,
  }),
  ...(shape === 'rounded' && {
    borderRadius: Number(theme.shape.borderRadius) * 1.5,
  }),
  ...(!filled && {
    opacity: 0.48,
    '&:hover': {
      opacity: 1,
    },
  }),
  ...(filled && {
    color: alpha(theme.palette.common.white, 0.8),
    backgroundColor: alpha(theme.palette.grey[900], 0.48),
    '&:hover': {
      backgroundColor: alpha(theme.palette.grey[900], 0.72),
    },
  }),
  ...(hasChild && {
    zIndex: 9,
    top: '50%',
    position: 'absolute',
    marginTop: '-20px',
  }),
}));

// ----------------------------------------------------------------------

export interface CarouselArrowsProps extends StackProps {
  filled?: boolean;
  shape?: 'rounded' | 'circular';
  children?: React.ReactNode;
  onNext?: () => void;
  onPrev?: () => void;
  leftButtonProps?: Partial<IconButtonProps>;
  rightButtonProps?: Partial<IconButtonProps>;
}

export function CarouselArrows({
  filled = false,
  shape = 'circular',
  children,
  onNext,
  onPrev,
  leftButtonProps,
  rightButtonProps,
  ...other
}: CarouselArrowsProps) {
  const hasChild = !!children;

  return (
    <Stack {...other}>
      {children}

      <StyledIconButton
        filled={filled}
        shape={shape}
        hasChild={hasChild}
        onClick={onPrev}
        {...leftButtonProps}
        sx={{
          left: 16,
          ...(hasChild && { left: 0 }),
          ...leftButtonProps?.sx,
        }}
      >
        <LeftIcon />
      </StyledIconButton>

      <StyledIconButton
        filled={filled}
        shape={shape}
        hasChild={hasChild}
        onClick={onNext}
        {...rightButtonProps}
        sx={{
          right: 16,
          ...(hasChild && { right: 0 }),
          ...rightButtonProps?.sx,
        }}
      >
        <RightIcon />
      </StyledIconButton>
    </Stack>
  );
}
