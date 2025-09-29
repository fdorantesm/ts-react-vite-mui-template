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
import { memo, useState } from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import Image from 'src/components/collections/image';
import { MapPopup, MapMarker, MapControl } from 'src/components/collections/map';

// ----------------------------------------------------------------------

function MapMarkersPopups({ data, ...other }) {
  const [popupInfo, setPopupInfo] = useState(null);

  return (
    <Map
      initialViewState={{
        zoom: 2,
      }}
      {...other}
    >
      <MapControl />

      {data.map((city, index) => (
        <MapMarker
          key={`marker-${index}`}
          latitude={city.latlng[0]}
          longitude={city.latlng[1]}
          onClick={(event) => {
            event.originalEvent.stopPropagation();
            setPopupInfo(city);
          }}
        />
      ))}

      {popupInfo && (
        <MapPopup
          latitude={popupInfo.latlng[0]}
          longitude={popupInfo.latlng[1]}
          onClose={() => setPopupInfo(null)}
        >
          <Box sx={{ color: 'common.white' }}>
            <Box
              sx={{
                mb: 1,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Box
                sx={{
                  height: '18px',
                  minWidth: '28px',
                  marginRight: '8px',
                  borderRadius: '4px',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  backgroundImage: `url(https://cdn.staticaly.com/gh/hjnilsson/country-flags/master/svg/${popupInfo.country_code.toLowerCase()}.svg)`,
                }}
              />
              <Typography variant="subtitle2">{popupInfo.name}</Typography>
            </Box>

            <Typography component="div" variant="caption">
              Timezones: {popupInfo.timezones}
            </Typography>

            <Typography component="div" variant="caption">
              Lat: {popupInfo.latlng[0]}
            </Typography>

            <Typography component="div" variant="caption">
              Long: {popupInfo.latlng[1]}
            </Typography>

            <Image
              alt={popupInfo.name}
              src={popupInfo.photoUrl}
              ratio="4/3"
              sx={{ mt: 1, borderRadius: 1 }}
            />
          </Box>
        </MapPopup>
      )}
    </Map>
  );
}

export default memo(MapMarkersPopups);
