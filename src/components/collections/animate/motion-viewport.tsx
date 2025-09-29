import { m } from 'motion/react';

import Box from '@mui/material/Box';
import type { BoxProps } from '@mui/material/Box';

import { useResponsive } from 'src/hooks/useResponsive';

import { varContainer } from './variants';

// ----------------------------------------------------------------------

export interface MotionViewportProps extends Omit<BoxProps, 'component'> {
  children: React.ReactNode;
  disableAnimatedMobile?: boolean;
}

export function MotionViewport({
  children,
  disableAnimatedMobile = true,
  ...other
}: MotionViewportProps) {
  const smDown = useResponsive('down', 'sm');

  if (smDown && disableAnimatedMobile) {
    return <Box {...other}>{children}</Box>;
  }

  return (
    <Box
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      component={m.div as any}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      variants={varContainer()}
      {...other}
    >
      {children}
    </Box>
  );
}
