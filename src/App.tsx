import type { JSX } from "react";
import { BrowserRouter } from "react-router-dom";

import { AppLayout } from "./components";
import { AppProviders } from "./providers";
import { AppRoutes } from "./routes";

export default function App(): JSX.Element {
  return (
    <AppProviders>
      <BrowserRouter>
        <AppLayout>
          <AppRoutes />
        </AppLayout>
      </BrowserRouter>
    </AppProviders>
  );
}
