import { useState } from 'react';
import { Box, Typography, Autocomplete, TextField, Paper, Stack } from '@mui/material';

import { ComponentsLayout } from './ComponentsIndexPage';

const countries = [
  { code: 'US', label: 'United States', phone: '+1' },
  { code: 'ES', label: 'Spain', phone: '+34' },
  { code: 'FR', label: 'France', phone: '+33' },
  { code: 'DE', label: 'Germany', phone: '+49' },
  { code: 'IT', label: 'Italy', phone: '+39' },
  { code: 'GB', label: 'United Kingdom', phone: '+44' },
  { code: 'CA', label: 'Canada', phone: '+1' },
  { code: 'MX', label: 'Mexico', phone: '+52' },
  { code: 'BR', label: 'Brazil', phone: '+55' },
  { code: 'AR', label: 'Argentina', phone: '+54' },
];

export function CountrySelectPage() {
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);

  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Country Select
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Autocomplete component for selecting countries with flags and phone codes.
        </Typography>

        <Paper sx={{ p: 3, maxWidth: 500 }}>
          <Stack spacing={3}>
            <Autocomplete
              options={countries}
              getOptionLabel={(option) => option.label}
              value={selectedCountry}
              onChange={(_, newValue) => setSelectedCountry(newValue || countries[0])}
              renderInput={(params) => <TextField {...params} label="Country" variant="outlined" />}
              renderOption={(props, option) => (
                <Box component="li" {...props}>
                  <Box sx={{ mr: 2, fontWeight: 'bold' }}>{option.code}</Box>
                  {option.label} ({option.phone})
                </Box>
              )}
            />

            {selectedCountry && (
              <Box sx={{ p: 2, backgroundColor: 'background.default', borderRadius: 1 }}>
                <Typography variant="body2">
                  Selected: {selectedCountry.label} ({selectedCountry.code}) -{' '}
                  {selectedCountry.phone}
                </Typography>
              </Box>
            )}
          </Stack>
        </Paper>
      </Box>
    </ComponentsLayout>
  );
}
