import React, { createContext, useContext, useState, useCallback } from 'react';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

// ----------------------------------------------------------------------

interface SnackbarMessage {
  id: string;
  message: string;
  severity?: 'success' | 'error' | 'warning' | 'info';
  autoHideDuration?: number;
}

interface SnackbarContextType {
  enqueueSnackbar: (message: string, options?: Omit<SnackbarMessage, 'id' | 'message'>) => void;
  closeSnackbar: (id: string) => void;
}

const SnackbarContext = createContext<SnackbarContextType | null>(null);

export const useSnackbar = () => {
  const context = useContext(SnackbarContext);
  if (!context) {
    throw new Error('useSnackbar must be used within a SnackbarProvider');
  }
  return context;
};

// ----------------------------------------------------------------------

interface SnackbarProviderProps {
  children: React.ReactNode;
}

export default function SnackbarProvider({ children }: SnackbarProviderProps) {
  const [snackbars, setSnackbars] = useState<SnackbarMessage[]>([]);

  const enqueueSnackbar = useCallback(
    (message: string, options: Omit<SnackbarMessage, 'id' | 'message'> = {}) => {
      const id = Math.random().toString(36).substr(2, 9);
      const newSnackbar: SnackbarMessage = {
        id,
        message,
        severity: 'success',
        autoHideDuration: 3000,
        ...options,
      };
      setSnackbars((prev) => [...prev, newSnackbar]);
    },
    []
  );

  const closeSnackbar = useCallback((id: string) => {
    setSnackbars((prev) => prev.filter((snackbar) => snackbar.id !== id));
  }, []);

  const contextValue: SnackbarContextType = {
    enqueueSnackbar,
    closeSnackbar,
  };

  return (
    <SnackbarContext.Provider value={contextValue}>
      {children}
      {snackbars.map((snackbar) => (
        <Snackbar
          key={snackbar.id}
          open
          autoHideDuration={snackbar.autoHideDuration}
          onClose={() => closeSnackbar(snackbar.id)}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <Alert
            severity={snackbar.severity}
            action={
              <IconButton
                size="small"
                aria-label="close"
                color="inherit"
                onClick={() => closeSnackbar(snackbar.id)}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            }
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      ))}
    </SnackbarContext.Provider>
  );
}
