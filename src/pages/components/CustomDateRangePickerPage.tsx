import { useState } from 'react';
import { Box, Typography, Paper, Stack, TextField } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import { ComponentsLayout } from './ComponentsIndexPage';

export function CustomDateRangePickerPage() {
  const [startDate, setStartDate] = useState<Date | null>(new Date());
  const [endDate, setEndDate] = useState<Date | null>(new Date());

  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Custom Date Range Picker
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Enhanced date range picker with custom styling and validation.
        </Typography>

        <Paper sx={{ p: 3, maxWidth: 500 }}>
          <Stack spacing={3}>
            <Typography variant="h6">Select Date Range</Typography>

            <DatePicker
              label="Start Date"
              value={startDate}
              onChange={(newValue) => setStartDate(newValue)}
              slots={{
                textField: TextField,
              }}
            />

            <DatePicker
              label="End Date"
              value={endDate}
              onChange={(newValue) => setEndDate(newValue)}
              minDate={startDate || undefined}
              slots={{
                textField: TextField,
              }}
            />

            {startDate && endDate && (
              <Box sx={{ p: 2, backgroundColor: 'background.default', borderRadius: 1 }}>
                <Typography variant="body2">
                  Selected Range: {startDate.toLocaleDateString()} - {endDate.toLocaleDateString()}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Duration:{' '}
                  {Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))}{' '}
                  days
                </Typography>
              </Box>
            )}
          </Stack>
        </Paper>
      </Box>
    </ComponentsLayout>
  );
}
