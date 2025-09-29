// import { ScaleControl, GeolocateControl, NavigationControl, FullscreenControl } from 'react-map-gl';

// Mock controls for build compatibility
const GeolocateControl = ({
  positionOptions,
  ...props
}: {
  positionOptions?: Record<string, unknown>;
}) => <div data-testid="mapbox-geolocate" {...positionOptions} {...props} />;
const FullscreenControl = () => <div data-testid="mapbox-fullscreen" />;
const ScaleControl = () => <div data-testid="mapbox-scale" />;
const NavigationControl = () => <div data-testid="mapbox-navigation" />;

import { StyledMapControls } from './styles';

// ----------------------------------------------------------------------

export default function MapControl({
  hideScaleControl,
  hideGeolocateControl,
  hideFullscreenControl,
  hideNavigationnControl,
}) {
  return (
    <>
      <StyledMapControls />

      {!hideGeolocateControl && <GeolocateControl positionOptions={{ enableHighAccuracy: true }} />}

      {!hideFullscreenControl && <FullscreenControl />}

      {!hideScaleControl && <ScaleControl />}

      {!hideNavigationnControl && <NavigationControl />}
    </>
  );
}
