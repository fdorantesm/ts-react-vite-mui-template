import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import FormHelperText from '@mui/material/FormHelperText';
import type { SxProps, Theme } from '@mui/material/styles';

// ----------------------------------------------------------------------

interface RHFUploadAvatarProps {
  name: string;
  file?: File | string | null;
  error?: boolean;
  helperText?: ReactNode;
  onChange?: (file: File | null) => void;
  sx?: SxProps<Theme>;
  [key: string]: unknown;
}

// Mock RHF Upload Avatar component
export function RHFUploadAvatar({
  name,
  file,
  error,
  helperText,
  onChange,
  ...other
}: RHFUploadAvatarProps) {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0] || null;
    onChange?.(selectedFile);
  };

  return (
    <div>
      <Box sx={{ position: 'relative', display: 'inline-block' }}>
        <Avatar
          src={typeof file === 'string' ? file : file ? URL.createObjectURL(file) : undefined}
          sx={{ width: 144, height: 144, border: error ? '2px solid red' : 'none' }}
          {...other}
        />
        <input
          type="file"
          accept="image/*"
          name={name}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: 0,
            cursor: 'pointer',
          }}
          onChange={handleFileChange}
        />
      </Box>

      {(error || helperText) && (
        <FormHelperText error={error} sx={{ px: 2, textAlign: 'center' }}>
          {helperText}
        </FormHelperText>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------

interface RHFUploadBoxProps {
  name: string;
  files?: File[];
  error?: boolean;
  helperText?: ReactNode;
  onChange?: (files: File[]) => void;
  sx?: SxProps<Theme>;
  [key: string]: unknown;
}

// Mock RHF Upload Box component
export function RHFUploadBox({
  name,
  files = [],
  error,
  helperText,
  onChange,
  ...other
}: RHFUploadBoxProps) {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);
    onChange?.(selectedFiles);
  };

  return (
    <Box
      sx={{
        border: error ? '2px dashed red' : '2px dashed #ccc',
        borderRadius: 1,
        p: 3,
        textAlign: 'center',
        position: 'relative',
      }}
      {...other}
    >
      <input
        type="file"
        multiple
        accept="image/*"
        name={name}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0,
          cursor: 'pointer',
        }}
        onChange={handleFileChange}
      />
      <Button variant="outlined">Upload Files ({files.length} selected)</Button>

      {(error || helperText) && (
        <FormHelperText error={error} sx={{ mt: 1 }}>
          {helperText}
        </FormHelperText>
      )}
    </Box>
  );
}

// ----------------------------------------------------------------------

interface RHFUploadProps {
  name: string;
  multiple?: boolean;
  helperText?: ReactNode;
  file?: File | null;
  files?: File[];
  error?: boolean;
  onChange?: (files: File[] | File | null) => void;
  sx?: SxProps<Theme>;
  [key: string]: unknown;
}

// Mock RHF Upload component
export function RHFUpload({
  name,
  multiple,
  helperText,
  file,
  files = [],
  error,
  onChange,
  ...other
}: RHFUploadProps) {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (multiple) {
      const selectedFiles = Array.from(event.target.files || []);
      onChange?.(selectedFiles);
    } else {
      const selectedFile = event.target.files?.[0] || null;
      onChange?.(selectedFile);
    }
  };

  return (
    <Box
      sx={{
        border: error ? '2px dashed red' : '2px dashed #ccc',
        borderRadius: 1,
        p: 3,
        textAlign: 'center',
        position: 'relative',
      }}
      {...other}
    >
      <input
        type="file"
        multiple={multiple}
        accept="image/*"
        name={name}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0,
          cursor: 'pointer',
        }}
        onChange={handleFileChange}
      />
      <Button variant="outlined">
        {multiple
          ? `Upload Files (${files.length} selected)`
          : file
          ? 'Change File'
          : 'Upload File'}
      </Button>

      {(error || helperText) && (
        <FormHelperText error={error} sx={{ px: 2, mt: 1 }}>
          {helperText}
        </FormHelperText>
      )}
    </Box>
  );
}
