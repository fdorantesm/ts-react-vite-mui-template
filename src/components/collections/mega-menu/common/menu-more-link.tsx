import Link from '@mui/material/Link';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

import { RouterLink } from 'src/routes/components';

// ----------------------------------------------------------------------

interface MenuMoreLinkProps {
  title: string;
  path: string;
}

export default function MenuMoreLink({ title, path }: MenuMoreLinkProps) {
  return (
    <Link
      component={RouterLink}
      to={path}
      color="inherit"
      sx={{
        alignItems: 'center',
        typography: 'caption',
        display: 'inline-flex',
        alignSelf: 'flex-end',
        fontWeight: 'fontWeightBold',
      }}
    >
      {title} <ArrowForwardIosIcon sx={{ width: 16, height: 16 }} />
    </Link>
  );
}
