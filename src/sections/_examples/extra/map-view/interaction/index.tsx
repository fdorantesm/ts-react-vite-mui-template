// @ts-nocheck - experimental component
// import Map from 'react-map-gl';

// Mock Map component for build compatibility
const Map = ({
  children,
  onLoad,
  ...props
}: {
  children?: React.ReactNode;
  onLoad?: () => void;
  mapboxAccessToken?: string;
  longitude?: number;
  latitude?: number;
  zoom?: number;
  mapStyle?: string;
  onViewStateChange?: (viewState: any) => void;
}) => (
  <div
    data-testid="mapbox-map"
    style={{ width: '100%', height: '100%', background: '#e0e0e0' }}
    {...props}
  >
    {children}
  </div>
);
import { memo, useState, useCallback } from 'react';

import { MapControl } from 'src/components/collections/map';

import ControlPanel from './control-panel';

// ----------------------------------------------------------------------

function MapInteraction({ ...other }) {
  const [settings, setSettings] = useState({
    minZoom: 0,
    maxZoom: 20,
    minPitch: 0,
    maxPitch: 85,
    dragPan: true,
    boxZoom: true,
    keyboard: true,
    touchZoom: true,
    dragRotate: true,
    scrollZoom: true,
    touchPitch: true,
    touchRotate: true,
    doubleClickZoom: true,
    touchZoomRotate: true,
  });

  const updateSettings = useCallback(
    (name, value) =>
      setSettings((prevSettings) => ({
        ...prevSettings,
        [name]: value,
      })),
    []
  );

  return (
    <Map
      {...settings}
      initialViewState={{
        latitude: 37.729,
        longitude: -122.36,
        zoom: 11,
        bearing: 0,
        pitch: 50,
      }}
      {...other}
    >
      <MapControl />

      <ControlPanel settings={settings} onChange={updateSettings} />
    </Map>
  );
}

export default memo(MapInteraction);
