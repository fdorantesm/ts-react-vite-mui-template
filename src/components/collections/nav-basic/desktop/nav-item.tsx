import type { ReactElement } from 'react';
import { forwardRef } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import type { SxProps, Theme } from '@mui/material/styles';
import { styled } from '@mui/material/styles';
import ListItemButton from '@mui/material/ListItemButton';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

import { RouterLink } from 'src/routes/components';

// ----------------------------------------------------------------------

interface NavItemProps {
  title?: string;
  path?: string;
  icon?: ReactElement;
  caption?: string;
  depth?: number;
  open?: boolean;
  active?: boolean;
  hasChild?: boolean;
  externalLink?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  onClick?: () => void;
  className?: string;
  sx?: SxProps<Theme>;
}

const NavItem = forwardRef<HTMLDivElement, NavItemProps>(
  (
    { title, path, icon, caption, depth = 1, open, active, hasChild, externalLink, ...other },
    ref
  ) => {
    const subItem = depth !== 1;

    const renderContent = (
      <StyledNavItem
        disableRipple
        disableTouchRipple
        ref={ref}
        open={Boolean(open)}
        depth={Number(depth)}
        active={Boolean(active)}
        {...other}
      >
        {icon && (
          <Box component="span" className="icon">
            {icon as ReactElement}
          </Box>
        )}

        <Box component="span" className="text-container">
          {title && (
            <Box component="span" className="label">
              {title}
            </Box>
          )}

          {caption && (
            <Box component="span" className="caption">
              {caption}
            </Box>
          )}
        </Box>

        {hasChild &&
          (subItem ? (
            <ArrowForwardIosIcon sx={{ width: 16 }} className="arrow" />
          ) : (
            <KeyboardArrowDownIcon sx={{ width: 16 }} className="arrow" />
          ))}
      </StyledNavItem>
    );

    if (externalLink)
      return (
        <Link href={path as string} target="_blank" rel="noopener" color="inherit" underline="none">
          {renderContent}
        </Link>
      );

    return (
      <Link component={RouterLink} to={(path as string) || ''} color="inherit" underline="none">
        {renderContent}
      </Link>
    );
  }
);

NavItem.displayName = 'NavItem';

export default NavItem;

// ----------------------------------------------------------------------

const StyledNavItem = styled(ListItemButton, {
  shouldForwardProp: (prop) => prop !== 'active' && prop !== 'open' && prop !== 'depth',
})<{ active?: boolean; open?: boolean; depth?: number }>(({ active, open, depth, theme }) => {
  const subItem = depth !== 1;

  const opened = open && !active;

  const baseStyles = {
    item: {
      ...theme.typography.body2,
      fontWeight: theme.typography.fontWeightMedium,
    },
    icon: {
      width: 20,
      height: 20,
      flexShrink: 0,
      marginRight: theme.spacing(1),
    },
    textContainer: {
      flexGrow: 1,
      display: 'inline-flex',
      flexDirection: 'column',
    },
    label: {
      flexGrow: 1,
    },
    caption: {
      ...theme.typography.caption,
      color: theme.palette.text.disabled,
    },
    arrow: {
      flexShrink: 0,
      marginLeft: theme.spacing(0.75),
    },
  };

  return {
    // Root item
    ...(!subItem && {
      ...baseStyles.item,
      padding: 0,
      minHeight: 40,
      transition: theme.transitions.create(['all'], {
        duration: theme.transitions.duration.shorter,
      }),
      '&:hover': {
        backgroundColor: 'transparent',
      },
      '& .icon': {
        ...baseStyles.icon,
      },
      '& .text-container': {
        ...baseStyles.textContainer,
      },
      '& .label': {
        ...baseStyles.label,
      },
      '& .caption': {
        ...baseStyles.caption,
        display: 'none',
      },
      '& .arrow': {
        ...baseStyles.arrow,
      },
      ...(active && {
        color: theme.palette.primary.main,
        fontWeight: theme.typography.fontWeightSemiBold,
      }),
      ...(opened && {
        opacity: 0.64,
      }),
    }),

    // Sub item
    ...(subItem && {
      ...baseStyles.item,
      fontSize: 13,
      borderRadius: 6,
      padding: theme.spacing(0.75, 1),
      color: theme.palette.text.secondary,
      '& .icon': {
        ...baseStyles.icon,
      },
      '& .text-container': {
        ...baseStyles.textContainer,
      },
      '& .label': {
        ...baseStyles.label,
      },
      '& .caption': {
        ...baseStyles.caption,
      },
      '& .arrow': {
        ...baseStyles.arrow,
        marginRight: theme.spacing(-0.5),
      },
      ...(active && {
        color: theme.palette.text.primary,
        backgroundColor: theme.palette.action.selected,
        fontWeight: theme.typography.fontWeightSemiBold,
      }),
      ...(opened && {
        color: theme.palette.text.primary,
        backgroundColor: theme.palette.action.hover,
      }),
    }),
  };
});
