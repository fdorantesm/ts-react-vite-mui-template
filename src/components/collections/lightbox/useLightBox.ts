import { useState, useCallback } from 'react';

// ----------------------------------------------------------------------

interface LightBoxSlide {
  src?: string;
  poster?: string;
  type?: 'video' | 'image';
}

interface UseLightBoxReturn {
  selected: number;
  open: boolean;
  onOpen: (slideUrl: string) => void;
  onClose: () => void;
  setSelected: (index: number) => void;
}

export default function useLightBox(slides: LightBoxSlide[]): UseLightBoxReturn {
  const [selected, setSelected] = useState(-1);

  const handleOpen = useCallback(
    (slideUrl: string) => {
      const slideIndex = slides.findIndex((slide) =>
        slide.type === 'video' ? slide.poster === slideUrl : slide.src === slideUrl
      );

      setSelected(slideIndex);
    },
    [slides]
  );

  const handleClose = useCallback(() => {
    setSelected(-1);
  }, []);

  return {
    selected,
    open: selected >= 0,
    onOpen: handleOpen,
    onClose: handleClose,
    setSelected,
  };
}
