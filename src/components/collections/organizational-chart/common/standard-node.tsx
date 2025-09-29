import Card from '@mui/material/Card';
import Avatar from '@mui/material/Avatar';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import type { SxProps } from '@mui/material/styles';

import CustomPopover, { usePopover } from '../../custom-popover';

// ----------------------------------------------------------------------

interface StandardNodeProps {
  node: {
    name?: string;
    role?: string;
    avatarUrl?: string;
  };
  onEdit?: () => void;
  onDelete?: () => void;
  sx?: SxProps;
}

export default function StandardNode({ node, onEdit, onDelete, sx }: StandardNodeProps) {
  const popover = usePopover();

  return (
    <>
      <Card
        sx={{
          p: 2,
          minWidth: 200,
          borderRadius: 1.5,
          textAlign: 'left',
          position: 'relative',
          display: 'inline-flex',
          flexDirection: 'column',
          textTransform: 'capitalize',
          ...sx,
        }}
      >
        <IconButton
          color={popover.open ? 'inherit' : 'default'}
          onClick={popover.onOpen}
          sx={{ position: 'absolute', top: 8, right: 8 }}
        >
          <MoreHorizIcon />
        </IconButton>

        <Avatar
          alt={node.name}
          src={node.avatarUrl || ''}
          sx={{ mr: 2, mb: 1, width: 48, height: 48 }}
        />

        <Typography variant="subtitle2" noWrap>
          {node.name}
        </Typography>

        <Typography variant="caption" component="div" noWrap sx={{ color: 'text.secondary' }}>
          {node.role}
        </Typography>
      </Card>

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="left-center"
        sx={{ width: 160 }}
      >
        {onDelete && (
          <MenuItem
            onClick={() => {
              popover.onClose();
              onDelete();
            }}
            sx={{ color: 'error.main' }}
          >
            <DeleteIcon />
            Delete
          </MenuItem>
        )}

        {onEdit && (
          <MenuItem
            onClick={() => {
              popover.onClose();
              onEdit();
            }}
          >
            <EditIcon />
            Edit
          </MenuItem>
        )}
      </CustomPopover>
    </>
  );
}
