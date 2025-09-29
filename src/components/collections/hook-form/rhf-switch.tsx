import type { ReactNode } from 'react';
import Switch from '@mui/material/Switch';
import FormHelperText from '@mui/material/FormHelperText';
import FormControlLabel from '@mui/material/FormControlLabel';
import type { SxProps, Theme } from '@mui/material/styles';

// ----------------------------------------------------------------------

interface RHFSwitchProps {
  name: string;
  helperText?: ReactNode;
  label?: string;
  checked?: boolean;
  onChange?: (event: unknown, checked: boolean) => void;
  sx?: SxProps<Theme>;
  [key: string]: unknown;
}

// Mock RHF Switch component for now
export function RHFSwitch({
  name,
  helperText,
  label,
  checked,
  onChange,
  ...other
}: RHFSwitchProps) {
  return (
    <div>
      <FormControlLabel
        control={<Switch name={name} checked={checked} onChange={onChange} />}
        label={label}
        {...other}
      />

      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </div>
  );
}
