// @ts-nocheck - experimental component
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';

import { Carousel, useCarousel, CarouselArrowIndex } from 'src/components/collections/carousel';

// ----------------------------------------------------------------------

export default function CarouselBasic1({ data }) {
  const carousel = useCarousel({
    autoplay: true,
  });

  return (
    <Card>
      <Carousel ref={carousel.carouselRef} {...carousel.carouselSettings}>
        {data.map((item) => (
          <Box
            key={item.id}
            sx={{
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                display: 'block',
                paddingTop: '100%', // 1:1 aspect ratio
              },
              '& img': {
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              },
            }}
          >
            <img alt={item.title} src={item.coverUrl} loading="lazy" />
          </Box>
        ))}
      </Carousel>

      <CarouselArrowIndex
        index={carousel.currentIndex}
        total={data.length}
        onNext={carousel.onNext}
        onPrev={carousel.onPrev}
      />
    </Card>
  );
}
