import { Stack } from '@mui/material';
import { Typography } from '@mui/material';

interface SearchPlaceHolderProps {
  message?: string;
}

export default function SearchPlaceHolder({ message }: SearchPlaceHolderProps) {
  return (
    <Stack sx={{ alignItems: 'center' }}>
      <Typography my={4} variant="h3" color="primary.lighter">
        {message}
      </Typography>
      <img alt="icon" src="/assets/illustrations/illustration_search.svg" width={800} />
    </Stack>
  );
}
