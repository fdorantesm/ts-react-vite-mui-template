import { useTheme } from '@mui/material/styles';

import { useWidth } from 'src/hooks/useResponsive';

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

function remToPx(value: string): number {
  return Math.round(parseFloat(value) * 16);
}

interface TypographyResult {
  fontSize: number;
  lineHeight: number;
  fontWeight: string | number;
  letterSpacing: string | number;
}

export function useTypography(variant: TypographyVariant): TypographyResult {
  const theme = useTheme();
  const breakpoints = useWidth();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const typography = theme.typography as any;
  const variantConfig = typography[variant];

  const key = theme.breakpoints.up(breakpoints === 'xl' ? 'lg' : breakpoints);

  const hasResponsive =
    variant === 'h1' ||
    variant === 'h2' ||
    variant === 'h3' ||
    variant === 'h4' ||
    variant === 'h5' ||
    variant === 'h6';

  const getFont = hasResponsive && variantConfig[key] ? variantConfig[key] : variantConfig;

  const fontSize = remToPx(getFont.fontSize);
  const lineHeight = Number(variantConfig.lineHeight) * fontSize;
  const { fontWeight, letterSpacing } = variantConfig;

  return { fontSize, lineHeight, fontWeight, letterSpacing };
}
