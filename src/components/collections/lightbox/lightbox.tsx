import ReactLightbox, { useLightboxState, type Slide } from 'yet-another-react-lightbox';

import Box from '@mui/material/Box';
import CloseIcon from '@mui/icons-material/Close';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CenterFocusWeakIcon from '@mui/icons-material/CenterFocusWeak';
import FitScreenIcon from '@mui/icons-material/FitScreen';

import StyledLightbox from './styles';
import { getPlugins } from './lightbox-plugins';

// ----------------------------------------------------------------------

interface LightboxProps {
  slides?: Slide[];
  disabledZoom?: boolean;
  disabledVideo?: boolean;
  disabledTotal?: boolean;
  disabledCaptions?: boolean;
  disabledSlideshow?: boolean;
  disabledThumbnails?: boolean;
  disabledFullscreen?: boolean;
  onGetCurrentIndex?: (index: number) => void;
  [key: string]: unknown;
}

export default function Lightbox({
  slides,
  disabledZoom,
  disabledVideo,
  disabledTotal,
  disabledCaptions,
  disabledSlideshow,
  disabledThumbnails,
  disabledFullscreen,
  onGetCurrentIndex,
  ...other
}: LightboxProps) {
  const totalItems = slides ? slides.length : 0;

  return (
    <>
      <StyledLightbox />

      <ReactLightbox
        slides={slides}
        animation={{ swipe: 240 }}
        carousel={{ finite: totalItems < 5 }}
        controller={{ closeOnBackdropClick: true }}
        plugins={getPlugins({
          disabledZoom,
          disabledVideo,
          disabledCaptions,
          disabledSlideshow,
          disabledThumbnails,
          disabledFullscreen,
        })}
        on={{
          view: ({ index }) => {
            if (onGetCurrentIndex) {
              onGetCurrentIndex(index);
            }
          },
        }}
        toolbar={{
          buttons: [
            <DisplayTotal key={0} totalItems={totalItems} disabledTotal={disabledTotal} />,
            'close',
          ],
        }}
        render={{
          iconClose: () => <CloseIcon sx={{ width: 24 }} />,
          iconZoomIn: () => <ZoomInIcon sx={{ width: 24 }} />,
          iconZoomOut: () => <ZoomOutIcon sx={{ width: 24 }} />,
          iconSlideshowPlay: () => <PlayArrowIcon sx={{ width: 24 }} />,
          iconSlideshowPause: () => <PauseIcon sx={{ width: 24 }} />,
          iconPrev: () => <ChevronLeftIcon sx={{ width: 32 }} />,
          iconNext: () => <ChevronRightIcon sx={{ width: 32 }} />,
          iconExitFullscreen: () => <CenterFocusWeakIcon sx={{ width: 24 }} />,
          iconEnterFullscreen: () => <FitScreenIcon sx={{ width: 24 }} />,
        }}
        {...other}
      />
    </>
  );
}

// ----------------------------------------------------------------------

interface DisplayTotalProps {
  totalItems?: number;
  disabledTotal?: boolean;
}

export function DisplayTotal({ totalItems, disabledTotal }: DisplayTotalProps) {
  const { currentIndex } = useLightboxState();

  if (disabledTotal) {
    return null;
  }

  return (
    <Box
      component="span"
      className="yarl__button"
      sx={{
        typography: 'body2',
        alignItems: 'center',
        display: 'inline-flex',
        justifyContent: 'center',
      }}
    >
      <strong> {currentIndex + 1} </strong> / {totalItems}
    </Box>
  );
}
