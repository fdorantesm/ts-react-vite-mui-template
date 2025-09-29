// @ts-nocheck - experimental component
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';

import { paths } from 'src/routes/paths';

import { _mock } from 'src/_mock';

import CustomBreadcrumbs from 'src/components/collections/custom-breadcrumbs';

import ComponentHero from 'src/sections/_examples/component-hero';

import CarouselBasic1 from './carousel-basic-1';
import CarouselBasic2 from './carousel-basic-2';
import CarouselBasic3 from './carousel-basic-3';
import CarouselBasic4 from './carousel-basic-4';
import CarouselAnimation from './carousel-animation';
import CarouselThumbnail from './carousel-thumbnail';
import CarouselCenterMode from './carousel-center-mode';

// ----------------------------------------------------------------------

const _carouselsExample = [
  {
    id: _mock.id(0),
    title: 'Ocean Adventures',
    coverUrl: _mock.image.cover(2), // Ocean waves
    description: 'Explore the vast beauty of ocean landscapes',
  },
  {
    id: _mock.id(1),
    title: 'Urban Exploration',
    coverUrl: _mock.image.cover(5), // City skyline
    description: 'Discover the rhythm of city life',
  },
  {
    id: _mock.id(2),
    title: 'Desert Wonders',
    coverUrl: _mock.image.cover(4), // Desert sunset
    description: 'Experience the magic of desert landscapes',
  },
  {
    id: _mock.id(3),
    title: 'Forest Adventures',
    coverUrl: _mock.image.cover(3), // Forest path
    description: 'Journey through mystical forest trails',
  },
  {
    id: _mock.id(4),
    title: 'Tropical Paradise',
    coverUrl: _mock.image.cover(10), // Tropical beach
    description: 'Escape to pristine tropical beaches',
  },
  {
    id: _mock.id(5),
    title: 'Winter Wonderland',
    coverUrl: _mock.image.cover(11), // Snow mountains
    description: 'Embrace the beauty of snow-capped peaks',
  },
  {
    id: _mock.id(6),
    title: 'Countryside Charm',
    coverUrl: _mock.image.cover(17), // Countryside
    description: 'Discover the peace of rural landscapes',
  },
  {
    id: _mock.id(7),
    title: 'Rocky Coastlines',
    coverUrl: _mock.image.cover(18), // Rocky coast
    description: 'Explore dramatic coastal formations',
  },
  {
    id: _mock.id(8),
    title: 'Starry Nights',
    coverUrl: _mock.image.cover(21), // Starry night
    description: 'Marvel at the beauty of night skies',
  },
  {
    id: _mock.id(9),
    title: 'Valley Views',
    coverUrl: _mock.image.cover(13), // Valley landscape
    description: 'Admire sweeping valley vistas',
  },
  {
    id: _mock.id(10),
    title: 'Mountain Peaks',
    coverUrl: _mock.image.cover(14), // Mountain landscape
    description: 'Conquer majestic mountain heights',
  },
  {
    id: _mock.id(11),
    title: 'River Journey',
    coverUrl: _mock.image.cover(15), // River scenery
    description: 'Follow the path of flowing rivers',
  },
  {
    id: _mock.id(12),
    title: 'Sunrise Glory',
    coverUrl: _mock.image.cover(16), // Sunrise scene
    description: 'Witness breathtaking sunrise moments',
  },
  {
    id: _mock.id(13),
    title: 'Cave Exploration',
    coverUrl: _mock.image.cover(19), // Cave interior
    description: 'Discover mysterious underground worlds',
  },
  {
    id: _mock.id(14),
    title: 'Meadow Dreams',
    coverUrl: _mock.image.cover(20), // Flower meadow
    description: 'Walk through colorful wildflower fields',
  },
  {
    id: _mock.id(15),
    title: 'Lighthouse Views',
    coverUrl: _mock.image.cover(22), // Lighthouse scene
    description: 'Stand guard with coastal lighthouses',
  },
  {
    id: _mock.id(16),
    title: 'Autumn Colors',
    coverUrl: _mock.image.cover(23), // Autumn forest
    description: 'Experience the magic of fall foliage',
  },
  {
    id: _mock.id(17),
    title: 'Crystal Lakes',
    coverUrl: _mock.image.cover(24), // Lake reflection
    description: 'Find serenity by pristine lake waters',
  },
  {
    id: _mock.id(18),
    title: 'Volcanic Landscapes',
    coverUrl: _mock.image.cover(1), // Volcanic terrain
    description: 'Witness the raw power of volcanic formations',
  },
  {
    id: _mock.id(19),
    title: 'Arctic Expedition',
    coverUrl: _mock.image.cover(6), // Arctic ice
    description: 'Explore the frozen wilderness of the Arctic',
  },
  {
    id: _mock.id(20),
    title: 'Jungle Mysteries',
    coverUrl: _mock.image.cover(7), // Dense jungle
    description: 'Uncover secrets hidden in tropical jungles',
  },
  {
    id: _mock.id(21),
    title: 'Prairie Sunsets',
    coverUrl: _mock.image.cover(8), // Prairie landscape
    description: 'Experience endless horizons and golden sunsets',
  },
  {
    id: _mock.id(22),
    title: 'Coral Reefs',
    coverUrl: _mock.image.cover(9), // Underwater coral
    description: 'Dive into vibrant underwater ecosystems',
  },
  {
    id: _mock.id(23),
    title: 'Ancient Ruins',
    coverUrl: _mock.image.cover(12), // Historical ruins
    description: 'Walk through remnants of ancient civilizations',
  },
  {
    id: _mock.id(24),
    title: 'Sakura Gardens',
    coverUrl: _mock.image.cover(25), // Cherry blossoms
    description: 'Celebrate the delicate beauty of cherry blossoms',
  },
];

// ----------------------------------------------------------------------

export default function CarouselView() {
  return (
    <>
      <ComponentHero>
        <CustomBreadcrumbs
          heading="Carousel"
          links={[
            {
              name: 'Components',
              href: paths.components,
            },
            { name: 'Carousel' },
          ]}
          moreLink={['https://react-slick.neostack.com']}
        />
      </ComponentHero>

      <Container sx={{ my: 10 }}>
        <Box
          gap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          }}
          sx={{
            mb: 3,
            alignItems: 'flex-start',
          }}
        >
          <Card>
            <CardHeader title="Carousel Basic 1" />
            <CardContent>
              <CarouselBasic1 data={_carouselsExample.slice(0, 4)} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Carousel Basic 2" />
            <CardContent>
              <CarouselBasic2 data={_carouselsExample.slice(4, 8)} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Carousel Basic 3" />
            <CardContent>
              <CarouselBasic3 data={_carouselsExample.slice(8, 12)} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Carousel Basic 4" />
            <CardContent>
              <CarouselBasic4 data={_carouselsExample.slice(4, 8)} />
            </CardContent>
          </Card>
        </Box>

        <Stack spacing={3}>
          <Card>
            <CardHeader title="Carousel Thumbnail" />
            <CardContent>
              <CarouselThumbnail data={_carouselsExample.slice(0, 8)} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Carousel Center Mode" subheader="Customs shape & icon button" />
            <CardContent>
              <CarouselCenterMode data={_carouselsExample} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Carousel Animation" />
            <CardContent>
              <CarouselAnimation data={_carouselsExample.slice(8, 12)} />
            </CardContent>
          </Card>
        </Stack>
      </Container>
    </>
  );
}
