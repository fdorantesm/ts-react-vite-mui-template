import type { ReactNode } from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import type { SxProps, Theme } from '@mui/material/styles';

// ----------------------------------------------------------------------

interface AutocompleteOption {
  label: string;
  value: string;
}

interface RHFAutocompleteProps {
  name: string;
  label?: string;
  helperText?: ReactNode;
  placeholder?: string;
  options?: AutocompleteOption[];
  value?: AutocompleteOption | AutocompleteOption[] | null;
  onChange?: (event: unknown, value: AutocompleteOption | AutocompleteOption[] | null) => void;
  multiple?: boolean;
  sx?: SxProps<Theme>;
  [key: string]: unknown;
}

// Mock RHF Autocomplete component for now
export function RHFAutocomplete({
  name,
  label,
  helperText,
  placeholder,
  options = [],
  value,
  onChange,
  multiple,
  ...other
}: RHFAutocompleteProps) {
  return (
    <Autocomplete
      id={`autocomplete-${name}`}
      options={options}
      value={value}
      onChange={onChange}
      multiple={multiple}
      getOptionLabel={(option) => option?.label || ''}
      isOptionEqualToValue={(option, value) => option.value === value.value}
      renderInput={(params) => (
        <TextField
          {...params}
          name={name}
          label={label}
          placeholder={placeholder}
          helperText={helperText}
          inputProps={{
            ...params.inputProps,
            autoComplete: 'new-password',
          }}
        />
      )}
      {...other}
    />
  );
}
