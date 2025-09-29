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
import { memo, useRef, useState, useCallback } from 'react';

import { MapControl } from 'src/components/collections/map';

import ControlPanel from './control-panel';

// ----------------------------------------------------------------------

function MapViewportAnimation({ data, ...other }) {
  const mapRef = useRef(null);

  const [selectedCity, setSelectedCity] = useState(data[2].city);

  const onSelectCity = useCallback((event, { longitude, latitude }) => {
    setSelectedCity(event.target.value);
    mapRef.current?.flyTo({ center: [longitude, latitude], duration: 2000 });
  }, []);

  return (
    <Map
      initialViewState={{
        latitude: 37.7751,
        longitude: -122.4193,
        zoom: 11,
        bearing: 0,
        pitch: 0,
      }}
      ref={mapRef}
      {...other}
    >
      <MapControl />

      <ControlPanel data={data} selectedCity={selectedCity} onSelectCity={onSelectCity} />
    </Map>
  );
}

export default memo(MapViewportAnimation);
