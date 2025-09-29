import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { usePathname } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

// ----------------------------------------------------------------------

interface NavItem {
  title: string;
  path: string;
}

interface NavList {
  subheader: string;
  items: NavItem[];
}

import type { SxProps, Theme } from '@mui/material/styles';

// ----------------------------------------------------------------------

interface SlotProps {
  subheader?: SxProps<Theme>;
  subItem?: SxProps<Theme>;
}

interface NavSubListProps {
  data: NavList[];
  slotProps?: SlotProps;
  [key: string]: unknown;
}

export default function NavSubList({ data, slotProps, ...other }: NavSubListProps) {
  const pathname = usePathname();

  return (
    <>
      {data.map((list: NavList, index: number) => (
        <Stack key={list.subheader + index} spacing={1} {...other}>
          {list.subheader && (
            <Typography variant="subtitle2" noWrap sx={slotProps?.subheader}>
              {list.subheader}
            </Typography>
          )}

          {list.items.map((link: NavItem) => {
            const active = pathname === link.path || pathname === `${link.path}/`;

            return (
              <Link
                noWrap
                key={link.title}
                component={RouterLink}
                to={link.path}
                className={active ? 'active' : ''}
                variant="body2"
                sx={{
                  fontSize: 13,
                  color: 'text.secondary',
                  transition: (theme) => theme.transitions.create('all'),
                  '&:hover': {
                    color: 'text.primary',
                  },
                  ...(active && {
                    color: 'text.primary',
                    textDecoration: 'underline',
                    fontWeight: 'fontWeightSemiBold',
                  }),
                  ...(slotProps?.subItem || {}),
                }}
              >
                {link.title}
              </Link>
            );
          })}
        </Stack>
      ))}
    </>
  );
}
