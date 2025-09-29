import type { ReactNode, FormEventHandler } from 'react';

// ----------------------------------------------------------------------

interface FormProviderProps {
  children: ReactNode;
  onSubmit: FormEventHandler<HTMLFormElement>;
  methods: Record<string, unknown>;
}

// Mock FormProvider component for now
export function FormProvider({ children, onSubmit, methods }: FormProviderProps) {
  return (
    <div data-methods={JSON.stringify(methods)}>
      <form onSubmit={onSubmit}>{children}</form>
    </div>
  );
}

export default FormProvider;
