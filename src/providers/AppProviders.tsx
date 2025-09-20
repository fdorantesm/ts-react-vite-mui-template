import type { JSX, PropsWithChildren } from "react";
import { ThemeProvider } from "../theme/theme-provider";
import type { ThemeOptions } from "../theme/types";

type AppProvidersProps = PropsWithChildren<{
  themeOverrides?: ThemeOptions;
}>;

/**
 * Central registry for context providers shared across the application shell.
 */
export function AppProviders({ children, themeOverrides }: AppProvidersProps): JSX.Element {
  return <ThemeProvider themeOverrides={themeOverrides}>{children}</ThemeProvider>;
}
