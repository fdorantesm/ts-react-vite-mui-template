import highlight from '../../../utils/highlight';

import type { ReactNode } from 'react';
import ReactQuill from './react-quill';
import type { SxProps, Theme } from '@mui/material/styles';
import { alpha } from '@mui/material/styles';

import { StyledEditor } from './styles';
import Toolbar from './toolbar';
import { formats } from './formats';

// ----------------------------------------------------------------------

interface EditorProps {
  id?: string;
  error?: boolean;
  simple?: boolean;
  helperText?: ReactNode;
  sx?: SxProps<Theme>;
  [key: string]: unknown;
}

export default function Editor({
  id = 'minimal-quill',
  error,
  simple = false,
  helperText,
  sx,
  ...other
}: EditorProps) {
  // Ensure highlight configuration is applied when editor mounts
  highlight.configure();
  const modules = {
    toolbar: {
      container: `#${id}`,
    },
    history: {
      delay: 500,
      maxStack: 100,
      userOnly: true,
    },
    syntax: true,
    clipboard: {
      matchVisual: false,
    },
  };

  return (
    <>
      <StyledEditor
        sx={{
          ...(error && {
            border: (theme) => `solid 1px ${theme.palette.error.main}`,
            '& .ql-editor': {
              bgcolor: (theme) => alpha(theme.palette.error.main, 0.08),
            },
          }),
          ...sx,
        }}
      >
        <Toolbar id={id} simple={simple} />

        <ReactQuill
          modules={modules}
          formats={formats}
          placeholder="Write something awesome..."
          {...other}
        />
      </StyledEditor>

      {helperText && helperText}
    </>
  );
}
