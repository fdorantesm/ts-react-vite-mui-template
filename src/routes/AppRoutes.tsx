import { Routes, Route } from 'react-router-dom';
import type { JSX } from 'react';

import { HomePage } from '@/pages/home/HomePage';
import {
  ComponentsIndexPage,
  IconsPage,
  TypographyPage,
  ColorUtilsPage,
  SvgColorPage,
  BreadcrumbsPage,
  NavigationBarPage,
  NavSectionPage,
  MegaMenuPage,
  TablePage,
  LabelPage,
  ImagePage,
  LightboxPage,
  CarouselPage,
  ChartPage,
  OrganizationalChartPage,
  FileThumbnailPage,
  UploadPage,
  EditorPage,
  FormValidationPage,
  CountrySelectPage,
  CustomDateRangePickerPage,
  SnackbarPage,
  LoadingScreenPage,
  EmptyContentPage,
  ProgressBarPage,
  AnimatePage,
  ScrollProgressPage,
  ScrollbarPage,
  TextMaxLinePage,
  MarkdownPage,
  WalktourPage,
  CustomDialogPage,
  CustomPopoverPage,
  SettingsPage,
  MapPage,
  LogoPage,
  MultiLanguagePage,
  SearchNotFoundPage,
  CopyToClipboardPage,
} from '@/pages/components';

/**
 * Declare top-level application routes here to keep navigation discoverable.
 */
export function AppRoutes(): JSX.Element {
  return (
    <Routes>
      <Route index element={<HomePage />} />

      {/* Component Library Routes */}
      <Route path="/components" element={<ComponentsIndexPage />} />

      {/* Foundation */}
      <Route path="/components/icons" element={<IconsPage />} />
      <Route path="/components/typography" element={<TypographyPage />} />
      <Route path="/components/color-utils" element={<ColorUtilsPage />} />
      <Route path="/components/svg-color" element={<SvgColorPage />} />

      {/* Navigation */}
      <Route path="/components/breadcrumbs" element={<BreadcrumbsPage />} />
      <Route path="/components/navigation-bar" element={<NavigationBarPage />} />
      <Route path="/components/nav-section" element={<NavSectionPage />} />
      <Route path="/components/mega-menu" element={<MegaMenuPage />} />

      {/* Data Display */}
      <Route path="/components/table" element={<TablePage />} />
      <Route path="/components/label" element={<LabelPage />} />
      <Route path="/components/image" element={<ImagePage />} />
      <Route path="/components/lightbox" element={<LightboxPage />} />
      <Route path="/components/carousel" element={<CarouselPage />} />
      <Route path="/components/chart" element={<ChartPage />} />
      <Route path="/components/organizational-chart" element={<OrganizationalChartPage />} />
      <Route path="/components/file-thumbnail" element={<FileThumbnailPage />} />

      {/* Inputs */}
      <Route path="/components/upload" element={<UploadPage />} />
      <Route path="/components/editor" element={<EditorPage />} />
      <Route path="/components/form-validation" element={<FormValidationPage />} />
      <Route path="/components/country-select" element={<CountrySelectPage />} />
      <Route path="/components/custom-date-range-picker" element={<CustomDateRangePickerPage />} />

      {/* Feedback */}
      <Route path="/components/snackbar" element={<SnackbarPage />} />
      <Route path="/components/loading-screen" element={<LoadingScreenPage />} />
      <Route path="/components/empty-content" element={<EmptyContentPage />} />
      <Route path="/components/progress-bar" element={<ProgressBarPage />} />

      {/* Utils */}
      <Route path="/components/animate" element={<AnimatePage />} />
      <Route path="/components/scroll-progress" element={<ScrollProgressPage />} />
      <Route path="/components/scrollbar" element={<ScrollbarPage />} />
      <Route path="/components/text-max-line" element={<TextMaxLinePage />} />
      <Route path="/components/markdown" element={<MarkdownPage />} />
      <Route path="/components/walktour" element={<WalktourPage />} />

      {/* Layout */}
      <Route path="/components/custom-dialog" element={<CustomDialogPage />} />
      <Route path="/components/custom-popover" element={<CustomPopoverPage />} />
      <Route path="/components/settings" element={<SettingsPage />} />

      {/* Extra */}
      <Route path="/components/map" element={<MapPage />} />
      <Route path="/components/logo" element={<LogoPage />} />
      <Route path="/components/multi-language" element={<MultiLanguagePage />} />
      <Route path="/components/search-not-found" element={<SearchNotFoundPage />} />
      <Route path="/components/copy-to-clipboard" element={<CopyToClipboardPage />} />
    </Routes>
  );
}
