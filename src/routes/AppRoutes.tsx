import { Route, Routes } from "react-router-dom";
import type { JSX } from "react";

import { HomePage } from "../pages/home/HomePage";

/**
 * Declare top-level application routes here to keep navigation discoverable.
 */
export function AppRoutes(): JSX.Element {
  return (
    <Routes>
      <Route index element={<HomePage />} />
    </Routes>
  );
}
