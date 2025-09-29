import { forwardRef } from 'react';
import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';

// MUI Icons imports
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import SettingsIcon from '@mui/icons-material/Settings';
import HomeIcon from '@mui/icons-material/Home';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import FavoriteIcon from '@mui/icons-material/Favorite';
import StarIcon from '@mui/icons-material/Star';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DownloadIcon from '@mui/icons-material/Download';
import UploadIcon from '@mui/icons-material/Upload';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import FilterListIcon from '@mui/icons-material/FilterList';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import VisibilityIcon from '@mui/icons-material/Visibility';
import RefreshIcon from '@mui/icons-material/Refresh';
import PrintIcon from '@mui/icons-material/Print';
import ShareIcon from '@mui/icons-material/Share';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import ChatIcon from '@mui/icons-material/Chat';
import GroupIcon from '@mui/icons-material/Group';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';

// ----------------------------------------------------------------------

interface IconifyProps {
  icon: string;
  width?: number | string;
  height?: number | string;
  sx?: SxProps<Theme>;
  style?: React.CSSProperties;
}

// Enhanced Iconify component using MUI Icons
const Iconify = forwardRef<HTMLDivElement, IconifyProps>(
  ({ icon, width = 20, height = 20, sx, style, ...other }, ref) => {
    // Map Iconify icon names to MUI icon components
    const getMuiIcon = (iconName: string) => {
      const iconMap: Record<string, React.ReactElement> = {
        // Eva icons
        'eva:checkmark-fill': <CheckIcon />,
        'eva:close-fill': <CloseIcon />,
        'eva:arrow-back-fill': <ArrowBackIcon />,
        'eva:arrow-forward-fill': <ArrowForwardIcon />,
        'eva:arrow-ios-forward-fill': <ArrowForwardIcon />,
        'eva:arrow-ios-back-fill': <ArrowBackIcon />,
        'eva:arrow-ios-downward-fill': <KeyboardArrowDownIcon />,
        'eva:arrow-up-fill': <ArrowUpwardIcon />,
        'eva:arrow-down-fill': <ArrowDownwardIcon />,
        'eva:menu-fill': <MenuIcon />,
        'eva:search-fill': <SearchIcon />,
        'eva:settings-2-fill': <SettingsIcon />,
        'eva:home-fill': <HomeIcon />,
        'eva:person-fill': <PersonIcon />,
        'eva:email-fill': <EmailIcon />,
        'eva:phone-fill': <PhoneIcon />,
        'eva:calendar-fill': <CalendarTodayIcon />,
        'eva:clock-fill': <AccessTimeIcon />,
        'eva:heart-fill': <FavoriteIcon />,
        'eva:star-fill': <StarIcon />,
        'eva:edit-fill': <EditIcon />,
        'eva:trash-2-fill': <DeleteIcon />,
        'eva:plus-fill': <AddIcon />,
        'eva:minus-fill': <RemoveIcon />,
        'eva:more-horizontal-fill': <MoreHorizIcon />,
        'eva:more-vertical-fill': <MoreVertIcon />,
        'eva:cloud-upload-fill': <CloudUploadIcon />,
        'eva:cloud-download-fill': <CloudDownloadIcon />,
        'eva:eye-fill': <VisibilityIcon />,
        'eva:refresh-fill': <RefreshIcon />,
        'eva:attach-2-fill': <AttachFileIcon />,
        'eva:diagonal-arrow-right-up-fill': <TrendingUpIcon />,
        'eva:diagonal-arrow-left-down-fill': <TrendingDownIcon />,

        // Solar icons
        'solar:phone-bold': <PhoneIcon />,
        'solar:calendar-date-bold': <CalendarTodayIcon />,
        'solar:trash-bin-trash-bold': <DeleteIcon />,
        'solar:restart-bold': <RestartAltIcon />,
        'solar:printer-minimalistic-bold': <PrintIcon />,
        'solar:share-bold': <ShareIcon />,
        'solar:users-group-rounded-bold': <GroupIcon />,
        'solar:user-rounded-bold': <PersonIcon />,
        'solar:heart-bold': <FavoriteIcon />,
        'solar:chat-round-dots-bold': <ChatIcon />,
        'solar:pen-bold': <EditIcon />,
        'solar:eraser-bold': <DeleteIcon />,
        'solar:gallery-add-bold': <PhotoLibraryIcon />,

        // Other common icons
        'mingcute:close-line': <CloseIcon />,
        'mingcute:add-line': <AddIcon />,
        'ic:round-filter-list': <FilterListIcon />,
        'ic:round-thumb-up': <ThumbUpIcon />,
        'material-symbols:download': <DownloadIcon />,
        'material-symbols:upload': <UploadIcon />,
        'fluent:mail-24-filled': <EmailIcon />,
        'logos:mastercard': <CreditCardIcon />,
        'logos:visa': <CreditCardIcon />,

        // Special icons and fallbacks
        'noto:rightwards-hand': <ArrowForwardIcon />,
        'ant-design:android-filled': <PhoneIcon />,
        'mingcute:windows-fill': <Box component="span">⊞</Box>,
        'mingcute:apple-fill': <Box component="span">🍎</Box>,
        'solar:cup-star-bold': <StarIcon />,
      };

      return (
        iconMap[iconName] || (
          <Box component="span" sx={{ fontSize: '14px' }}>
            ●
          </Box>
        )
      );
    };

    const iconElement = getMuiIcon(icon);

    return (
      <Box
        ref={ref}
        component="span"
        sx={{
          width,
          height,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          '& > svg': {
            width: typeof width === 'number' ? `${width}px` : width,
            height: typeof height === 'number' ? `${height}px` : height,
          },
          ...(sx || {}),
        }}
        style={style}
        {...other}
      >
        {iconElement}
      </Box>
    );
  }
);

Iconify.displayName = 'Iconify';

export { Iconify };
