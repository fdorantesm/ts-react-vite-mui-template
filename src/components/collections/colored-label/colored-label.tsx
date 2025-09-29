import { Typography } from '@mui/material';

import Label from '../label';
// We'll mock Iconify for now since it's not installed
// import Iconify from '../iconify';

type LabelColor = 'default' | 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';

interface ColoredLabelProps {
  color?: LabelColor;
  text: string;
}

export default function ColoredLabel({ color = 'default', text }: ColoredLabelProps) {
  return (
    <Label color={color}>
      {/* Temporary icon replacement until Iconify is set up */}
      <span style={{ marginRight: '4px', fontSize: '12px' }}>●</span>
      <Typography fontWeight="600" fontSize="1em">
        {text.charAt(0).toUpperCase() + text.slice(1)}
      </Typography>
    </Label>
  );
}
