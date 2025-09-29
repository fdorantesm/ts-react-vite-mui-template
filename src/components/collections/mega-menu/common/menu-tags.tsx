import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

// ----------------------------------------------------------------------

interface Tag {
  title: string;
  path: string;
}

interface MenuTagsProps {
  tags: Tag[];
  [key: string]: unknown;
}

export default function MenuTags({ tags, ...other }: MenuTagsProps) {
  return (
    <Box {...other}>
      <Typography
        variant="caption"
        sx={{
          mr: 0.5,
          fontWeight: 'fontWeightBold',
        }}
      >
        Hot Products:
      </Typography>

      {tags.map((tag: Tag, index: number) => (
        <Link
          key={tag.title}
          component={RouterLink}
          to={tag.path}
          variant="caption"
          sx={{
            color: 'text.secondary',
            transition: (theme) => theme.transitions.create(['color']),
            '&:hover': {
              color: 'text.primary',
            },
          }}
        >
          {index === 0 ? tag.title : `, ${tag.title} `}
        </Link>
      ))}
    </Box>
  );
}
