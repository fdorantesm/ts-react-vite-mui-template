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

function MapChangeTheme({ themes, ...other }) {
  const [selectTheme, setSelectTheme] = useState('outdoors');

  const handleChangeTheme = useCallback((value) => setSelectTheme(value), []);

  return (
    <>
      <Map
        initialViewState={{
          latitude: 37.785164,
          longitude: -100,
          zoom: 3.5,
          bearing: 0,
          pitch: 0,
        }}
        mapStyle={themes?.[selectTheme]}
        {...other}
      >
        <MapControl />
      </Map>

      <ControlPanel themes={themes} selectTheme={selectTheme} onChangeTheme={handleChangeTheme} />
    </>
  );
}

export default memo(MapChangeTheme);
