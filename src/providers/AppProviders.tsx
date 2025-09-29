import type { JSX, PropsWithChildren } from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { ThemeProvider } from '@/theme/theme-provider';
import type { ThemeOptions } from '@/theme/types';
import { SnackbarProvider } from 'src/components/collections/snackbar';

type AppProvidersProps = PropsWithChildren<{
  themeOverrides?: ThemeOptions;
}>;

/**
 * Central registry for context providers shared across the application shell.
 */
export function AppProviders({ children, themeOverrides }: AppProvidersProps): JSX.Element {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <ThemeProvider themeOverrides={themeOverrides}>
        <SnackbarProvider>{children}</SnackbarProvider>
      </ThemeProvider>
    </LocalizationProvider>
  );
}
