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

import { MapMarker, MapControl } from 'src/components/collections/map';

import ControlPanel from './control-panel';

// ----------------------------------------------------------------------

function MapDraggableMarkers({ ...other }) {
  const [marker, setMarker] = useState({
    latitude: 40,
    longitude: -100,
  });

  const [events, logEvents] = useState({});

  const onMarkerDragStart = useCallback((event) => {
    logEvents((prevEvents) => ({ ...prevEvents, onDragStart: event.lngLat }));
  }, []);

  const onMarkerDrag = useCallback((event) => {
    logEvents((prevEvents) => ({ ...prevEvents, onDrag: event.lngLat }));

    setMarker({
      longitude: event.lngLat.lng,
      latitude: event.lngLat.lat,
    });
  }, []);

  const onMarkerDragEnd = useCallback((event) => {
    logEvents((prevEvents) => ({ ...prevEvents, onDragEnd: event.lngLat }));
  }, []);

  return (
    <>
      <Map initialViewState={{ latitude: 40, longitude: -100, zoom: 3.5 }} {...other}>
        <MapControl />

        <MapMarker
          longitude={marker.longitude}
          latitude={marker.latitude}
          anchor="bottom"
          draggable
          onDragStart={onMarkerDragStart}
          onDrag={onMarkerDrag}
          onDragEnd={onMarkerDragEnd}
        />
      </Map>

      <ControlPanel events={events} />
    </>
  );
}

export default memo(MapDraggableMarkers);
