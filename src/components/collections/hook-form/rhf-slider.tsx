import type { ReactNode } from 'react';
import Slider from '@mui/material/Slider';
import FormHelperText from '@mui/material/FormHelperText';
import type { SxProps, Theme } from '@mui/material/styles';

// ----------------------------------------------------------------------

interface RHFSliderProps {
  name: string;
  helperText?: ReactNode;
  value?: number | number[];
  onChange?: (event: Event, value: number | number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  marks?: boolean | Array<{ value: number; label?: string }>;
  sx?: SxProps<Theme>;
  [key: string]: unknown;
}

// Mock RHF Slider component for now
export function RHFSlider({ name, helperText, value, onChange, ...other }: RHFSliderProps) {
  return (
    <>
      <Slider name={name} value={value} onChange={onChange} valueLabelDisplay="auto" {...other} />

      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </>
  );
}
