import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import FormHelperText from '@mui/material/FormHelperText';
import type { SxProps, Theme } from '@mui/material/styles';

// ----------------------------------------------------------------------

interface RHFCodeProps {
  name: string;
  length?: number;
  value?: string;
  onChange?: (value: string) => void;
  error?: boolean;
  helperText?: ReactNode;
  sx?: SxProps<Theme>;
  [key: string]: unknown;
}

// Mock RHF Code component for now
export function RHFCode({
  name,
  length = 6,
  value = '',
  onChange,
  error,
  helperText,
  ...other
}: RHFCodeProps) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value.replace(/\D/g, '').slice(0, length);
    onChange?.(newValue);
  };

  const digits = value.split('').concat(Array(length - value.length).fill(''));

  return (
    <div>
      <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center' }} {...other}>
        {Array.from({ length }, (_, index) => (
          <TextField
            key={index}
            name={`${name}-${index}`}
            value={digits[index] || ''}
            onChange={index === 0 ? handleChange : undefined}
            inputProps={{
              maxLength: index === 0 ? length : 1,
              style: {
                textAlign: 'center',
                fontSize: '1.5rem',
                width: '48px',
                height: '48px',
                padding: 0,
              },
            }}
            error={error}
            placeholder="-"
            variant="outlined"
            size="small"
            disabled={index > 0}
            sx={{
              width: 56,
              '& .MuiInputBase-input': {
                textAlign: 'center',
                padding: '12px',
              },
            }}
          />
        ))}
      </Box>

      {(error || helperText) && (
        <FormHelperText sx={{ px: 2, textAlign: 'center', mt: 1 }} error={error}>
          {helperText}
        </FormHelperText>
      )}
    </div>
  );
}
