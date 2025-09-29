import { memo, forwardRef } from 'react';
import { Box } from '@mui/material';
import type { BoxProps } from '@mui/material';
import { styled } from '@mui/material/styles';
import ReactApexChart from 'react-apexcharts';
import type { Props as ApexChartProps } from 'react-apexcharts';

// ----------------------------------------------------------------------

const StyledChart = styled(Box)(() => ({
  '& .apexcharts-canvas': {
    '& .apexcharts-xaxistooltip': {
      '&:before': { borderBottomColor: 'transparent' },
      '&:after': { borderBottomColor: 'currentColor' },
    },
    '& .apexcharts-yaxistooltip': {
      '&:before': { borderLeftColor: 'transparent' },
      '&:after': { borderLeftColor: 'currentColor' },
    },
  },
}));

// ----------------------------------------------------------------------

interface ChartProps extends BoxProps {
  type: ApexChartProps['type'];
  series: ApexChartProps['series'];
  options?: ApexChartProps['options'];
  width?: ApexChartProps['width'];
  height?: ApexChartProps['height'];
}

const Chart = forwardRef<HTMLDivElement, ChartProps>(
  ({ type, series, options, width, height, sx, ...other }, ref) => {
    return (
      <StyledChart ref={ref} sx={sx} {...other}>
        <ReactApexChart
          type={type}
          series={series}
          options={options}
          width={width}
          height={height}
        />
      </StyledChart>
    );
  }
);

Chart.displayName = 'Chart';

export default memo(Chart);
