import type { ReactNode } from 'react';
import Select from '@mui/material/Select';
import Checkbox from '@mui/material/Checkbox';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import type { SxProps, Theme } from '@mui/material/styles';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

interface RHFSelectProps {
  name: string;
  native?: boolean;
  maxHeight?: number | string;
  helperText?: ReactNode;
  PaperPropsSx?: SxProps<Theme>;
  children?: ReactNode;
  value?: unknown;
  onChange?: (event: unknown) => void;
  label?: string;
  sx?: SxProps<Theme>;
  [key: string]: unknown;
}

// Mock RHF Select component for now
export function RHFSelect({
  name,
  native,
  maxHeight = 220,
  helperText,
  children,
  PaperPropsSx,
  ...other
}: RHFSelectProps) {
  return (
    <TextField
      name={name}
      select
      fullWidth
      SelectProps={{
        native,
        MenuProps: {
          PaperProps: {
            sx: {
              ...(!native && {
                maxHeight: typeof maxHeight === 'number' ? maxHeight : 'unset',
              }),
              ...PaperPropsSx,
            },
          },
        },
        sx: { textTransform: 'capitalize' },
      }}
      helperText={helperText}
      {...other}
    >
      {children}
    </TextField>
  );
}

// ----------------------------------------------------------------------

interface MultiSelectOption {
  value: string;
  label: string;
}

interface RHFMultiSelectProps {
  name: string;
  chip?: boolean;
  label?: string;
  options: MultiSelectOption[];
  checkbox?: boolean;
  placeholder?: string;
  helperText?: ReactNode;
  sx?: SxProps<Theme>;
  [key: string]: unknown;
}

// Mock RHF MultiSelect component for now
export function RHFMultiSelect({
  name,
  label,
  options,
  checkbox,
  placeholder,
  helperText,
  ...other
}: RHFMultiSelectProps) {
  return (
    <FormControl {...other}>
      {label && <InputLabel id={name}>{label}</InputLabel>}

      <Select
        multiple
        displayEmpty={!!placeholder}
        id={`multiple-${name}`}
        labelId={name}
        label={label}
        name={name}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {checkbox && <Checkbox size="small" disableRipple />}
            {option.label}
          </MenuItem>
        ))}
      </Select>

      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}
