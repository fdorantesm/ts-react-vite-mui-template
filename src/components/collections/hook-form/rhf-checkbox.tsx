import type { ReactNode } from 'react';
import Checkbox from '@mui/material/Checkbox';
import FormGroup from '@mui/material/FormGroup';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormControlLabel, { formControlLabelClasses } from '@mui/material/FormControlLabel';
import type { FormControlLabelProps } from '@mui/material/FormControlLabel';

// ----------------------------------------------------------------------

interface RHFCheckboxProps extends Omit<FormControlLabelProps, 'control'> {
  name: string;
  helperText?: ReactNode;
}

// Mock RHF Checkbox component for now
export function RHFCheckbox({ name, helperText, ...other }: RHFCheckboxProps) {
  return (
    <div>
      <FormControlLabel control={<Checkbox name={name} />} {...other} />
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </div>
  );
}


// ----------------------------------------------------------------------

interface CheckboxOption {
  value: string;
  label: string;
}

interface RHFMultiCheckboxProps {
  row?: boolean;
  name: string;
  label?: string;
  options: CheckboxOption[];
  spacing?: number;
  helperText?: ReactNode;
  sx?: Record<string, unknown>;
  [key: string]: unknown;
}

// Mock RHF MultiCheckbox component for now
export function RHFMultiCheckbox({
  row,
  name,
  label,
  options,
  spacing,
  helperText,
  sx,
  ...other
}: RHFMultiCheckboxProps) {
  return (
    <FormControl component="fieldset">
      {label && (
        <FormLabel component="legend" sx={{ typography: 'body2' }}>
          {label}
        </FormLabel>
      )}

      <FormGroup
        sx={{
          ...(row && {
            flexDirection: 'row',
          }),
          [`& .${formControlLabelClasses.root}`]: {
            '&:not(:last-of-type)': {
              mb: spacing || 0,
            },
            ...(row && {
              mr: 0,
              '&:not(:last-of-type)': {
                mr: spacing || 2,
              },
            }),
          },
          ...sx,
        }}
      >
        {options.map((option) => (
          <FormControlLabel
            key={option.value}
            control={<Checkbox name={`${name}-${option.value}`} />}
            label={option.label}
            {...other}
          />
        ))}
      </FormGroup>

      {helperText && <FormHelperText sx={{ mx: 0 }}>{helperText}</FormHelperText>}
    </FormControl>
  );
}
