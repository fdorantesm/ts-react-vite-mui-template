// @ts-nocheck - experimental component
import { memo, useRef } from 'react';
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
  filter,
  ...props
}: {
  id: string;
  type: string;
  source?: string;
  paint?: Record<string, unknown>;
  filter?: unknown[];
  [key: string]: unknown;
}) => <div data-testid="mapbox-layer" data-id={id} data-type={type} {...props} />;
const Source = ({
  id,
  type,
  data,
  cluster,
  children,
  ...props
}: {
  id: string;
  type: string;
  data?: unknown;
  cluster?: boolean;
  children?: React.ReactNode;
  [key: string]: unknown;
}) => (
  <div data-testid="mapbox-source" data-id={id} data-type={type} {...props}>
    {children}
  </div>
);

import { clusterLayer, clusterCountLayer, unclusteredPointLayer } from './layers';

// ----------------------------------------------------------------------

function MapClusters({ ...other }) {
  const mapRef = useRef(null);

  const onClick = (event) => {
    const feature = event.features?.[0];

    const clusterId = feature?.properties?.cluster_id;

    const mapboxSource = mapRef.current?.getSource('earthquakes');

    mapboxSource.getClusterExpansionZoom(clusterId, (error, zoom) => {
      if (error) {
        return;
      }

      if (feature?.geometry.type === 'Point') {
        mapRef.current?.easeTo({
          center: feature?.geometry.coordinates,
          zoom: Number.isNaN(zoom) ? 3 : zoom,
          duration: 500,
        });
      }
    });
  };

  return (
    <Map
      initialViewState={{
        latitude: 40.67,
        longitude: -103.59,
        zoom: 3,
      }}
      interactiveLayerIds={[clusterLayer.id || '']}
      onClick={onClick}
      ref={mapRef}
      {...other}
    >
      <Source
        id="earthquakes"
        type="geojson"
        data="https://docs.mapbox.com/mapbox-gl-js/assets/earthquakes.geojson"
        cluster
        clusterMaxZoom={14}
        clusterRadius={50}
      >
        <Layer {...clusterLayer} />
        <Layer {...clusterCountLayer} />
        <Layer {...unclusteredPointLayer} />
      </Source>
    </Map>
  );
}

export default memo(MapClusters);
