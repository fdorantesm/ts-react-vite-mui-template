import type { ReactNode } from 'react';
import TextField from '@mui/material/TextField';
import type { TextFieldProps } from '@mui/material/TextField';

// ----------------------------------------------------------------------

interface RHFTextFieldProps extends Omit<TextFieldProps, 'name'> {
  name: string;
  helperText?: ReactNode;
  type?: string;
}

// Mock RHF TextField component for now
export function RHFTextField({ name, helperText, type, ...other }: RHFTextFieldProps) {
  return <TextField name={name} fullWidth type={type} helperText={helperText} {...other} />;
}
