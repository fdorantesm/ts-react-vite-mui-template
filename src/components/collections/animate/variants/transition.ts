// ----------------------------------------------------------------------

interface TranHoverProps {
  duration?: number;
  ease?: number[];
}

export const varTranHover = (props?: TranHoverProps) => {
  const duration = props?.duration || 0.32;
  const ease = props?.ease || [0.43, 0.13, 0.23, 0.96];

  return { duration, ease };
};

interface TranEnterProps {
  durationIn?: number;
  easeIn?: number[];
}

export const varTranEnter = (props?: TranEnterProps) => {
  const duration = props?.durationIn || 0.64;
  const ease = props?.easeIn || [0.43, 0.13, 0.23, 0.96];

  return { duration, ease };
};

interface TranExitProps {
  durationOut?: number;
  easeOut?: number[];
}

export const varTranExit = (props?: TranExitProps) => {
  const duration = props?.durationOut || 0.48;
  const ease = props?.easeOut || [0.43, 0.13, 0.23, 0.96];

  return { duration, ease };
};
