import { useTheme } from '@mui/material/styles';

// ----------------------------------------------------------------------

interface ChartOptions {
  [key: string]: unknown;
}

export default function useChart(options?: ChartOptions): ChartOptions {
  const theme = useTheme();

  // Return a simple chart configuration
  const defaultOptions: ChartOptions = {
    chart: {
      background: 'transparent',
      foreColor: theme.palette.text.primary,
    },
    colors: [
      theme.palette.primary.main,
      theme.palette.secondary.main,
      theme.palette.error.main,
      theme.palette.warning.main,
      theme.palette.info.main,
      theme.palette.success.main,
    ],
    ...options,
  };

  return defaultOptions;
}
