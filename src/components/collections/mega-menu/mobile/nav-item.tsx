import type { SxProps, Theme } from '@mui/material/styles';

import { forwardRef } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import { alpha, styled } from '@mui/material/styles';
import ListItemButton from '@mui/material/ListItemButton';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

import { RouterLink } from 'src/routes/components';

// ----------------------------------------------------------------------

interface NavItemProps {
  title?: string;
  path?: string;
  icon?: React.ReactNode;
  open?: boolean;
  active?: boolean;
  hasChild?: boolean;
  externalLink?: boolean;
  onClick?: () => void;
  className?: string;
  sx?: SxProps<Theme>;
}

const NavItem = forwardRef<HTMLDivElement, NavItemProps>(
  ({ title, path, icon, active, hasChild, externalLink, ...other }, ref) => {
    const renderContent = (
      <StyledNavItem ref={ref} active={active} {...other}>
        {icon && (
          <Box component="span" className="icon">
            {icon}
          </Box>
        )}

        {title && (
          <Box component="span" className="label">
            {title}
          </Box>
        )}

        {hasChild && <ArrowForwardIosIcon sx={{ width: 16 }} className="arrow" />}
      </StyledNavItem>
    );

    if (externalLink)
      return (
        <Link href={path} target="_blank" rel="noopener" underline="none" color="inherit">
          {renderContent}
        </Link>
      );

    if (hasChild) {
      return renderContent;
    }

    return (
      <Link component={RouterLink} to={path || ''} underline="none" color="inherit">
        {renderContent}
      </Link>
    );
  }
);

export default NavItem;

// ----------------------------------------------------------------------

const StyledNavItem = styled(ListItemButton, {
  shouldForwardProp: (prop) => prop !== 'active',
})<{ active?: boolean }>(({ active, theme }) => ({
  ...theme.typography.body2,
  paddingLeft: theme.spacing(2.5),
  paddingRight: theme.spacing(1.5),
  fontWeight: theme.typography.fontWeightMedium,
  '& .icon': {
    width: 20,
    height: 20,
    flexShrink: 0,
    marginRight: theme.spacing(2),
  },
  '& .label': {
    flexGrow: 1,
  },
  '& .arrow': {
    marginLeft: theme.spacing(0.75),
  },
  ...(active && {
    color: theme.palette.primary.main,
    fontWeight: theme.typography.fontWeightSemiBold,
    backgroundColor: alpha(theme.palette.primary.main, 0.08),
    '&:hover': {
      backgroundColor: alpha(theme.palette.primary.main, 0.16),
    },
  }),
}));
