// @ts-nocheck - experimental component

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';

import { Carousel, useCarousel, CarouselArrowIndex } from 'src/components/collections/carousel';

// ----------------------------------------------------------------------

export default function CarouselBasic2({ data }) {
  const carousel = useCarousel({
    fade: true,
    autoplay: true,
    initialSlide: 2,
  });

  return (
    <Card>
      <Carousel ref={carousel.carouselRef} {...carousel.carouselSettings}>
        {data.map((item) => (
          <Stack key={item.id}>
            <Box
              sx={{
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  display: 'block',
                  paddingTop: '75%', // 4:3 aspect ratio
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

            <CardContent sx={{ textAlign: 'left' }}>
              <Typography variant="h6" noWrap gutterBottom>
                {item.title}
              </Typography>

              <Typography variant="body2" sx={{ color: 'text.secondary' }} noWrap>
                {item.description}
              </Typography>
            </CardContent>
          </Stack>
        ))}
      </Carousel>

      <CarouselArrowIndex
        index={carousel.currentIndex}
        total={data.length}
        onNext={carousel.onNext}
        onPrev={carousel.onPrev}
        sx={{ bottom: 120 }}
      />
    </Card>
  );
}
