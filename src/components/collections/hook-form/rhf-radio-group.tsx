import type { ReactNode } from 'react';
import Radio from '@mui/material/Radio';
import FormLabel from '@mui/material/FormLabel';
import RadioGroup from '@mui/material/RadioGroup';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormControlLabel from '@mui/material/FormControlLabel';
import type { SxProps, Theme } from '@mui/material/styles';

// ----------------------------------------------------------------------

interface RadioOption {
  value: string;
  label: string;
}

interface RHFRadioGroupProps {
  row?: boolean;
  name: string;
  label?: string;
  options: RadioOption[];
  spacing?: number;
  helperText?: ReactNode;
  value?: string;
  onChange?: (event: unknown) => void;
  sx?: SxProps<Theme>;
  [key: string]: unknown;
}

// Mock RHF RadioGroup component for now
export function RHFRadioGroup({
  row,
  name,
  label,
  options,
  spacing,
  helperText,
  value,
  onChange,
  ...other
}: RHFRadioGroupProps) {
  const labelledby = label ? `${name}-${label}` : '';

  return (
    <FormControl component="fieldset" {...other}>
      {label && (
        <FormLabel component="legend" id={labelledby} sx={{ typography: 'body2' }}>
          {label}
        </FormLabel>
      )}

      <RadioGroup
        value={value}
        onChange={onChange}
        aria-labelledby={labelledby}
        row={row}
        name={name}
      >
        {options.map((option) => (
          <FormControlLabel
            key={option.value}
            value={option.value}
            control={<Radio />}
            label={option.label}
            sx={{
              '&:not(:last-of-type)': {
                mb: spacing || 0,
              },
              ...(row && {
                mr: 0,
                '&:not(:last-of-type)': {
                  mr: spacing || 2,
                },
              }),
            }}
          />
        ))}
      </RadioGroup>

      {helperText && <FormHelperText sx={{ mx: 0 }}>{helperText}</FormHelperText>}
    </FormControl>
  );
}
