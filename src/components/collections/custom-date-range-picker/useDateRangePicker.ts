import { useState, useCallback } from 'react';

import { fDate } from 'src/utils/date';

import { shortDateLabel } from './utils';

// ----------------------------------------------------------------------

export interface DateRangePickerReturn {
  startDate: Date | null;
  endDate: Date | null;
  onChangeStartDate: (date: Date | null) => void;
  onChangeEndDate: (date: Date | null) => void;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  onReset: () => void;
  selected: boolean;
  error: boolean;
  label: string;
  shortLabel: string;
  setStartDate: (date: Date | null) => void;
  setEndDate: (date: Date | null) => void;
}

export default function useDateRangePicker(
  start?: Date | null,
  end?: Date | null
): DateRangePickerReturn {
  const [open, setOpen] = useState(false);
  const [endDate, setEndDate] = useState<Date | null>(end || null);
  const [startDate, setStartDate] = useState<Date | null>(start || null);

  const error = start && end ? new Date(start).getTime() > new Date(end).getTime() : false;

  const onOpen = useCallback(() => {
    setOpen(true);
  }, []);

  const onClose = useCallback(() => {
    setOpen(false);
  }, []);

  const onChangeStartDate = useCallback((newValue: Date | null) => {
    setStartDate(newValue);
  }, []);

  const onChangeEndDate = useCallback(
    (newValue: Date | null) => {
      if (error) {
        setEndDate(null);
      }
      setEndDate(newValue);
    },
    [error]
  );

  const onReset = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
  }, []);

  return {
    startDate,
    endDate,
    onChangeStartDate,
    onChangeEndDate,
    //
    open,
    onOpen,
    onClose,
    onReset,
    //
    selected: !!startDate && !!endDate,
    error,
    //
    label: `${fDate(startDate)} - ${fDate(endDate)}`,
    shortLabel: shortDateLabel(startDate, endDate),
    //
    setStartDate,
    setEndDate,
  };
}
