import type { ReactNode } from 'react';
import { m, domMax, LazyMotion } from 'motion/react';

// ----------------------------------------------------------------------

interface MotionLazyProps {
  children: ReactNode;
}

export function MotionLazy({ children }: MotionLazyProps) {
  return (
    <LazyMotion strict features={domMax}>
      <m.div style={{ height: '100%' }}> {children} </m.div>
    </LazyMotion>
  );
}
