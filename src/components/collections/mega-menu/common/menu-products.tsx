import { Box, Link } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';

import { RouterLink } from 'src/routes/components';

import { varAlpha } from 'minimal-shared/utils';

import { Image } from '../../image';
import { TextMaxLine } from '../../text-max-line';
import { Carousel } from '../../carousel';

// ----------------------------------------------------------------------

interface Product {
  id: string;
  name: string;
  coverUrl: string;
  path: string;
}

interface MenuProductsProps {
  products: Product[];
  displayProduct?: number;
  sx?: SxProps<Theme>;
}

export default function MenuProducts({ products, displayProduct = 8, sx }: MenuProductsProps) {
  return (
    <Box sx={{ position: 'relative', pt: 2, ...sx }}>
      <Carousel
        slidesToShow={displayProduct}
        slidesToScroll={displayProduct}
        arrows={false}
        dots={false}
      >
        {products.map((product: Product) => (
          <Link
            key={product.id}
            component={RouterLink}
            to={product.path}
            color="inherit"
            underline="none"
            sx={{
              width: 1,
              height: 1,
              borderRadius: 1,
              border: (theme) =>
                `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
            }}
          >
            <Image
              alt={product.coverUrl}
              src={product.coverUrl}
              ratio="1/1"
              disabledEffect
              sx={{ borderRadius: 1, mb: 1 }}
            />

            <TextMaxLine variant="caption" sx={{ fontWeight: 'fontWeightSemiBold' }}>
              {product.name}
            </TextMaxLine>
          </Link>
        ))}
      </Carousel>
    </Box>
  );
}
