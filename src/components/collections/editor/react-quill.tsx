import { forwardRef } from 'react';
import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';

// ----------------------------------------------------------------------

interface ReactQuillProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  modules?: Record<string, unknown>;
  formats?: string[];
  theme?: string;
  readOnly?: boolean;
  children?: ReactNode;
  style?: React.CSSProperties;
  sx?: SxProps<Theme>;
}

// Mock ReactQuill component until the real one is installed
const ReactQuill = forwardRef<HTMLDivElement, ReactQuillProps>(
  ({ value = '', onChange, placeholder, readOnly, sx, style, ...other }, ref) => {
    const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (onChange) {
        onChange(event.target.value);
      }
    };

    return (
      <Box
        ref={ref}
        component={readOnly ? 'div' : 'textarea'}
        value={readOnly ? undefined : value}
        onChange={readOnly ? undefined : handleChange}
        placeholder={placeholder}
        sx={{
          width: '100%',
          minHeight: 200,
          padding: 2,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1,
          fontSize: 14,
          fontFamily: 'inherit',
          resize: 'vertical',
          '&:focus': {
            outline: 'none',
            borderColor: 'primary.main',
          },
          ...(readOnly && {
            backgroundColor: 'grey.50',
            cursor: 'default',
          }),
          ...sx,
        }}
        style={style}
        {...other}
      >
        {readOnly ? value : undefined}
      </Box>
    );
  }
);

ReactQuill.displayName = 'ReactQuill';

export default ReactQuill;
