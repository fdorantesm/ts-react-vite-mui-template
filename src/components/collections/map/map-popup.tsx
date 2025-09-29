import { StyledPopup } from './styles';

// ----------------------------------------------------------------------

export default function MapPopup({ sx, children, longitude = 0, latitude = 0, ...other }) {
  return (
    <StyledPopup anchor="bottom" longitude={longitude} latitude={latitude} sx={sx} {...other}>
      {children}
    </StyledPopup>
  );
}
