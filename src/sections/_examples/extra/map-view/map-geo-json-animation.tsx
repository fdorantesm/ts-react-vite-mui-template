// @ts-nocheck - experimental component
import { memo, useState, useEffect } from 'react';
// import Map, { Layer, Source } from 'react-map-gl';

// Mock components for build compatibility
const Map = ({ children, ...props }: { children?: React.ReactNode; [key: string]: unknown }) => (
  <div
    data-testid="mapbox-map"
    style={{ width: '100%', height: '100%', background: '#e0e0e0' }}
    {...props}
  >
    {children}
  </div>
);
const Layer = ({
  id,
  type,
  source,
  paint,
  ...props
}: {
  id: string;
  type: string;
  source?: string;
  paint?: Record<string, unknown>;
  [key: string]: unknown;
}) => <div data-testid="mapbox-layer" data-id={id} data-type={type} {...props} />;
const Source = ({
  id,
  type,
  data,
  children,
  ...props
}: {
  id: string;
  type: string;
  data?: unknown;
  children?: React.ReactNode;
  [key: string]: unknown;
}) => (
  <div data-testid="mapbox-source" data-id={id} data-type={type} {...props}>
    {children}
  </div>
);

import { useTheme } from '@mui/material/styles';

import { MapControl } from 'src/components/collections/map';

// ----------------------------------------------------------------------

function MapGeoJSONAnimation({ ...other }) {
  const theme = useTheme();

  const pointLayer = {
    id: 'point',
    type: 'circle',
    paint: {
      'circle-radius': 10,
      'circle-color': theme.palette.error.main,
    },
  };

  const [pointData, setPointData] = useState(null);

  useEffect(() => {
    const animation = window.requestAnimationFrame(() =>
      setPointData(
        pointOnCircle({
          center: [-100, 0],
          angle: Date.now() / 1000,
          radius: 20,
        })
      )
    );

    return () => window.cancelAnimationFrame(animation);
  });

  return (
    <Map
      initialViewState={{
        latitude: 0,
        longitude: -100,
        zoom: 3,
      }}
      mapStyle="mapbox://styles/mapbox/satellite-streets-v11"
      {...other}
    >
      <MapControl />

      {pointData && (
        <Source type="geojson" data={pointData}>
          <Layer {...pointLayer} />
        </Source>
      )}
    </Map>
  );
}

export default memo(MapGeoJSONAnimation);

// ----------------------------------------------------------------------

function pointOnCircle({ center, angle, radius }) {
  return {
    type: 'Point',
    coordinates: [center[0] + Math.cos(angle) * radius, center[1] + Math.sin(angle) * radius],
  };
}
