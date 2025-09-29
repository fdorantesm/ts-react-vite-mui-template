import { useRef, useState, useCallback } from 'react';
import type { Settings } from 'react-slick';

import { useTheme } from '@mui/material/styles';

// ----------------------------------------------------------------------

export interface CarouselSettings extends Omit<Settings, 'customPaging'> {
  initialSlide?: number;
  customPaging?: boolean;
  fade?: boolean;
}

export interface CarouselRef {
  slickPrev(): void;
  slickNext(): void;
  slickGoTo(slide: number): void;
}

export function useCarousel(props?: CarouselSettings) {
  const theme = useTheme();

  const carouselRef = useRef<CarouselRef | null>(null);

  const [currentIndex, setCurrentIndex] = useState(props?.initialSlide || 0);

  const [nav, setNav] = useState<CarouselRef | undefined>(undefined);

  const rtl = theme.direction === 'rtl';

  const carouselSettings: CarouselSettings = {
    arrows: false,
    dots: !!props?.customPaging,
    rtl,
    beforeChange: (_current: number, next: number) => setCurrentIndex(next),
    ...props,
    fade: !!(props?.fade && !rtl),
  };

  const onSetNav = useCallback(() => {
    if (carouselRef.current) {
      setNav(carouselRef.current);
    }
  }, []);

  const onPrev = useCallback(() => {
    if (carouselRef.current) {
      carouselRef.current.slickPrev();
    }
  }, []);

  const onNext = useCallback(() => {
    if (carouselRef.current) {
      carouselRef.current.slickNext();
    }
  }, []);

  const onTogo = useCallback((index: number) => {
    if (carouselRef.current) {
      carouselRef.current.slickGoTo(index);
    }
  }, []);

  return {
    nav,
    carouselRef,
    currentIndex,
    carouselSettings,
    //
    onPrev,
    onNext,
    onTogo,
    onSetNav,
    //
    setNav,
    setCurrentIndex,
  };
}
