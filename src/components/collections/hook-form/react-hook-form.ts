// Mock react-hook-form types and functions for TypeScript
export interface FieldValues {
  [x: string]: unknown;
}

export interface UseFormReturn<T extends FieldValues = FieldValues> {
  control: unknown;
  handleSubmit: (onSubmit: (data: T) => void) => (e?: React.BaseSyntheticEvent) => Promise<void>;
  formState: {
    errors: unknown;
    isSubmitting: boolean;
    isValid: boolean;
  };
  setValue: (name: keyof T, value: unknown) => void;
  getValues: () => T;
  watch: (name?: keyof T) => unknown;
  reset: (data?: T) => void;
}

export interface ControllerProps {
  name: string;
  control: unknown;
  render: ({ field, fieldState }: { field: unknown; fieldState: unknown }) => React.ReactNode;
  defaultValue?: unknown;
}

// Mock FormProvider - just exports the types for now
export const FormProvider = null;
export const Controller = null;
export const useController = null;
export const useFormContext = null;
export const useForm = null;
