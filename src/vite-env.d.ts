/// <reference types="vite/client" />

// Declaration for .jsx files
declare module '*.jsx' {
  import React from 'react';
  const Component: React.ComponentType<unknown>;
  export default Component;
}

// Generic module declarations for all collections components
declare module 'src/components/collections/*' {
  import { ComponentType } from 'react';
  const Component: ComponentType<unknown>;
  export default Component;
  export const useCarousel: (options?: unknown) => unknown;
  export const CarouselArrows: ComponentType<unknown>;
  export const CarouselDots: ComponentType<unknown>;
  export const CarouselArrowIndex: ComponentType<unknown>;
  export const useTypography: () => unknown;
  export const useSettingsContext: () => unknown;
  export const shortDateLabel: unknown;
  export const RHFSelect: ComponentType<unknown>;
  export const RHFTextField: ComponentType<unknown>;
  export const FormProvider: ComponentType<unknown>;
  export const ConfirmDialog: ComponentType<unknown>;
}
