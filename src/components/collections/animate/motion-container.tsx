import { m } from 'motion/react';

import Box from '@mui/material/Box';
import type { BoxProps } from '@mui/material/Box';

import { varContainer } from './variants';

// ----------------------------------------------------------------------

export interface MotionContainerProps extends Omit<BoxProps, 'component'> {
  animate?: boolean;
  action?: boolean;
  children: React.ReactNode;
}

export function MotionContainer({
  animate,
  action = false,
  children,
  ...other
}: MotionContainerProps) {
  if (action) {
    return (
      <Box
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        component={m.div as any}
        initial={false}
        animate={animate ? 'animate' : 'exit'}
        variants={varContainer()}
        {...other}
      >
        {children}
      </Box>
    );
  }

  return (
    <Box
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      component={m.div as any}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={varContainer()}
      {...other}
    >
      {children}
    </Box>
  );
}
