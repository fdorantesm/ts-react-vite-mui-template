import Box from '@mui/material/Box';
import { alpha, styled } from '@mui/material/styles';

// ----------------------------------------------------------------------

interface OwnerState {
  color: string;
  variant: string;
}

export const StyledLabel = styled(Box)<{ ownerState: OwnerState }>(({ theme, ownerState }) => {
  const lightMode = theme.palette.mode === 'light';

  const filledVariant = ownerState.variant === 'filled';

  const outlinedVariant = ownerState.variant === 'outlined';

  const softVariant = ownerState.variant === 'soft';

  const defaultStyle = {
    ...(ownerState.color === 'default' && {
      // FILLED
      ...(filledVariant && {
        color: lightMode ? theme.palette.common.white : theme.palette.grey[800],
        backgroundColor: theme.palette.text.primary,
      }),
      // OUTLINED
      ...(outlinedVariant && {
        backgroundColor: 'transparent',
        color: theme.palette.text.primary,
        border: `2px solid ${theme.palette.text.primary}`,
      }),
      // SOFT
      ...(softVariant && {
        color: theme.palette.text.secondary,
        backgroundColor: alpha(theme.palette.grey[500], 0.16),
      }),
    }),
  };

  // Helper to access palette colors safely with TypeScript
  const getColorFromPalette = (colorKey: string) => {
    const paletteAny = theme.palette as unknown as Record<
      string,
      { main?: string; contrastText?: string; dark?: string; light?: string }
    >;
    return paletteAny[colorKey];
  };

  const colorStyle = {
    ...(ownerState.color !== 'default' && {
      // FILLED
      ...(filledVariant && {
        color: getColorFromPalette(ownerState.color)?.contrastText,
        backgroundColor: getColorFromPalette(ownerState.color)?.main,
      }),
      // OUTLINED
      ...(outlinedVariant && {
        backgroundColor: 'transparent',
        color: getColorFromPalette(ownerState.color)?.main,
        border: `2px solid ${getColorFromPalette(ownerState.color)?.main}`,
      }),
      // SOFT
      ...(softVariant && {
        color: getColorFromPalette(ownerState.color)?.[lightMode ? 'dark' : 'light'],
        backgroundColor: alpha(getColorFromPalette(ownerState.color)?.main || '', 0.16),
      }),
    }),
  };

  return {
    height: 24,
    minWidth: 24,
    lineHeight: 0,
    borderRadius: 6,
    cursor: 'default',
    alignItems: 'center',
    whiteSpace: 'nowrap',
    display: 'inline-flex',
    justifyContent: 'center',
    textTransform: 'capitalize',
    padding: theme.spacing(0, 0.75),
    fontSize: theme.typography.pxToRem(12),
    fontWeight: theme.typography.fontWeightBold,
    transition: theme.transitions.create('all', {
      duration: theme.transitions.duration.shorter,
    }),
    ...defaultStyle,
    ...colorStyle,
  };
});
