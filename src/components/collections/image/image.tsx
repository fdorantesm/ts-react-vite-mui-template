import { forwardRef } from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import type { Effect } from 'react-lazy-load-image-component';

import Box from '@mui/material/Box';
import { alpha, useTheme } from '@mui/material/styles';
import type { BoxProps } from '@mui/material/Box';

import { getRatio } from './utils';

// ----------------------------------------------------------------------

export type ImageRatio = '4/3' | '3/4' | '6/4' | '4/6' | '16/9' | '9/16' | '21/9' | '9/21' | '1/1';

export interface ImageProps extends Omit<BoxProps, 'component'> {
  ratio?: ImageRatio;
  overlay?: string;
  disabledEffect?: boolean;
  alt?: string;
  src?: string;
  afterLoad?: () => void;
  delayTime?: number;
  threshold?: number;
  beforeLoad?: () => void;
  delayMethod?: string;
  placeholder?: React.ReactElement;
  wrapperProps?: Record<string, unknown>;
  effect?: Effect;
  visibleByDefault?: boolean;
  wrapperClassName?: string;
  useIntersectionObserver?: boolean;
}

const Image = forwardRef<HTMLSpanElement, ImageProps>(
  (
    {
      ratio,
      overlay,
      disabledEffect = false,
      alt,
      src,
      afterLoad,
      delayTime,
      threshold,
      beforeLoad,
      delayMethod,
      placeholder,
      wrapperProps,
      effect = 'blur' as Effect,
      visibleByDefault,
      wrapperClassName,
      useIntersectionObserver,
      sx,
      ...other
    },
    ref
  ) => {
    const theme = useTheme();

    const overlayStyles = !!overlay && {
      '&:before': {
        content: "''",
        top: 0,
        left: 0,
        width: 1,
        height: 1,
        zIndex: 1,
        position: 'absolute',
        background: overlay || alpha(theme.palette.grey[900], 0.48),
      },
    };

    const content = (
      <Box
        sx={{
          width: 1,
          height: 1,
          position: ratio ? 'absolute' : undefined,
          top: ratio ? 0 : undefined,
          left: ratio ? 0 : undefined,
        }}
      >
        <LazyLoadImage
          alt={alt}
          src={src}
          afterLoad={afterLoad}
          delayTime={delayTime}
          threshold={threshold}
          beforeLoad={beforeLoad}
          delayMethod={delayMethod as import('react-lazy-load-image-component').DelayMethod}
          placeholder={placeholder}
          wrapperProps={wrapperProps}
          visibleByDefault={visibleByDefault}
          effect={disabledEffect ? undefined : effect}
          useIntersectionObserver={useIntersectionObserver}
          wrapperClassName={wrapperClassName || 'component-image-wrapper'}
          placeholderSrc={disabledEffect ? '/assets/transparent.png' : '/assets/placeholder.svg'}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            verticalAlign: 'bottom',
          }}
        />
      </Box>
    );

    return (
      <Box
        ref={ref}
        component="span"
        className="component-image"
        sx={{
          overflow: 'hidden',
          position: 'relative',
          verticalAlign: 'bottom',
          display: 'inline-block',
          ...(!!ratio && {
            width: 1,
          }),
          '& span.component-image-wrapper': {
            width: 1,
            height: 1,
            verticalAlign: 'bottom',
            backgroundSize: 'cover !important',
            ...(!!ratio && {
              pt: getRatio(ratio),
            }),
          },
          ...overlayStyles,
          ...sx,
        }}
        {...other}
      >
        {content}
      </Box>
    );
  }
);

export { Image };
export default Image;
