import type { ReactNode } from 'react';
import Chip from '@mui/material/Chip';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import type { AutocompleteProps } from '@mui/material/Autocomplete';
import InputAdornment from '@mui/material/InputAdornment';
import FlagIcon from '@mui/icons-material/Flag';

import { countries } from 'src/assets/data';
import type { Country } from 'src/assets/data';

// ----------------------------------------------------------------------

interface CountrySelectProps
  extends Omit<
    AutocompleteProps<Country, boolean, boolean, boolean>,
    'renderOption' | 'renderInput' | 'renderTags' | 'options'
  > {
  label?: string;
  error?: boolean;
  helperText?: ReactNode;
  placeholder?: string;
}

export default function CountrySelect({
  label,
  error,
  helperText,
  placeholder,
  ...other
}: CountrySelectProps) {
  const multiple = other?.multiple;

  return (
    <Autocomplete
      options={countries}
      autoHighlight={!multiple}
      disableCloseOnSelect={multiple}
      renderOption={(props, option) => {
        const country = getCountry(option);

        if (!country.label) {
          return null;
        }

        return (
          <li {...props} key={country.label}>
            <FlagIcon key={country.label} sx={{ mr: 1 }} />
            {country.label} ({country.code}) +{country.phone}
          </li>
        );
      }}
      renderInput={(params) => {
        const country = getCountry(params.inputProps.value);

        const baseField = {
          ...params,
          label,
          placeholder,
          error: !!error,
          helperText,
          inputProps: {
            ...params.inputProps,
            autoComplete: 'new-password',
          },
        };

        if (multiple) {
          return <TextField {...baseField} />;
        }

        return (
          <TextField
            {...baseField}
            InputProps={{
              ...params.InputProps,
              startAdornment: (
                <InputAdornment
                  position="start"
                  sx={{
                    ...(!country.code && {
                      display: 'none',
                    }),
                  }}
                >
                  <FlagIcon sx={{ mr: -0.5, ml: 0.5 }} />
                </InputAdornment>
              ),
            }}
          />
        );
      }}
      renderTags={(selected, getTagProps) =>
        selected.map((option, index) => {
          const country = getCountry(option);

          return (
            <Chip
              {...getTagProps({ index })}
              key={country.label}
              label={country.label}
              icon={<FlagIcon />}
              size="small"
              variant="outlined"
            />
          );
        })
      }
      {...other}
    />
  );
}

// ----------------------------------------------------------------------

function getCountry(inputValue: unknown): Country {
  if (typeof inputValue === 'string') {
    const option = countries.find((country) => country.label === inputValue);
    return option || { code: '', label: '', phone: '' };
  }

  if (typeof inputValue === 'object' && inputValue !== null && 'label' in inputValue) {
    return inputValue as Country;
  }

  return { code: '', label: '', phone: '' };
}
