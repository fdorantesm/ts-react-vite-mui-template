import { forwardRef } from 'react';

import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import type { LinkProps } from '@mui/material/Link';
import type { TypographyProps } from '@mui/material/Typography';

import { useTypography } from './useTypography';

// ----------------------------------------------------------------------

type TypographyVariant =
  | 'body1'
  | 'body2'
  | 'button'
  | 'caption'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'inherit'
  | 'overline'
  | 'subtitle1'
  | 'subtitle2';

interface TextMaxLineProps extends Omit<TypographyProps, 'variant'> {
  asLink?: boolean;
  variant?: TypographyVariant;
  line?: number;
  persistent?: boolean;
  children: React.ReactNode;
}

const TextMaxLine = forwardRef<HTMLElement, TextMaxLineProps>(
  ({ asLink, variant = 'body1', line = 2, persistent = false, children, sx, ...other }, ref) => {
    const { lineHeight } = useTypography(variant);

    const styles = {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      display: '-webkit-box',
      WebkitLineClamp: line,
      WebkitBoxOrient: 'vertical' as const,
      ...(persistent && {
        height: lineHeight * line,
      }),
      ...sx,
    };

    if (asLink) {
      return (
        <Link
          color="inherit"
          ref={ref as React.Ref<HTMLAnchorElement>}
          variant={variant}
          sx={styles}
          {...(other as LinkProps)}
        >
          {children}
        </Link>
      );
    }

    return (
      <Typography
        ref={ref as React.Ref<HTMLSpanElement>}
        variant={variant}
        sx={styles}
        {...(other as TypographyProps)}
      >
        {children}
      </Typography>
    );
  }
);

export { TextMaxLine };
export default TextMaxLine;
