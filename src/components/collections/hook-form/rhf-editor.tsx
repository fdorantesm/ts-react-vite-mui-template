import type { ReactNode } from 'react';
import TextField from '@mui/material/TextField';
import FormHelperText from '@mui/material/FormHelperText';
import type { SxProps, Theme } from '@mui/material/styles';

// ----------------------------------------------------------------------

interface RHFEditorProps {
  name: string;
  helperText?: ReactNode;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  error?: boolean;
  sx?: SxProps<Theme>;
  [key: string]: unknown;
}

// Mock RHF Editor component for now
export function RHFEditor({
  name,
  helperText,
  value = '',
  onChange,
  placeholder = 'Enter text...',
  error,
  ...other
}: RHFEditorProps) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(event.target.value);
  };

  return (
    <div>
      <TextField
        id={name}
        name={name}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        multiline
        rows={6}
        fullWidth
        error={error}
        {...other}
      />

      {(error || helperText) && (
        <FormHelperText error={error} sx={{ px: 2, mt: 1 }}>
          {helperText}
        </FormHelperText>
      )}
    </div>
  );
}
