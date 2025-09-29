import { forwardRef } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import type { BoxProps } from '@mui/material/Box';
// import { useTheme } from '@mui/material/styles';

import { RouterLink } from 'src/routes/components';

// ----------------------------------------------------------------------

interface LogoProps extends BoxProps {
  disabledLink?: boolean;
}

const Logo = forwardRef<HTMLDivElement, LogoProps>(
  ({ disabledLink = false, sx, ...other }, ref) => {
    // const theme = useTheme();

    // const PRIMARY_LIGHT = theme.palette.primary.light;

    // const PRIMARY_MAIN = theme.palette.primary.main;

    // const PRIMARY_DARK = theme.palette.primary.dark;

    // OR using local (public folder)
    // -------------------------------------------------------
    // const logo = (
    //   <Box
    //     component="img"
    //     src="/logo/logo_single.svg" => your path
    //     sx={{ width: 40, height: 40, cursor: 'pointer', ...sx }}
    //   />
    // );

    const logo = (
      <Box
        ref={ref}
        component="div"
        sx={{
          width: 30,
          height: 30,
          display: 'inline-flex',
          ...sx,
        }}
        {...other}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 512 512"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_780_150086)">
            <rect width="512" height="512" fill="white" />
            <g clipPath="url(#clip1_780_150086)">
              <path
                d="M407.858 343.19C385.995 334.019 360.853 337.949 342.918 353.549C320.69 372.874 291.783 384.543 260.163 384.543C187.894 384.543 129.715 323.619 133.156 249.798C136.193 183.756 189.311 130.283 254.657 127.458C288.382 126.025 319.354 137.858 342.877 158.289C360.853 173.888 386.036 177.901 407.939 168.729C451.138 150.632 460.653 92.656 425.186 61.8254C380.935 23.4203 323.484 0.123366 260.649 0.000535453C120.767 -0.28607 7 114.52 7 256.021C7 397.399 120.322 512.001 260.163 512.001C323.282 512.001 380.975 488.663 425.267 450.012C460.653 419.181 451.017 361.287 407.899 343.19H407.858Z"
                fill="url(#paint0_linear_780_150086)"
              />
              <path
                d="M361.703 342.33C354.942 344.868 348.545 348.635 342.918 353.548C320.69 372.874 291.783 384.543 260.163 384.543C187.894 384.543 129.715 323.618 133.156 249.797C136.193 183.755 189.311 130.283 254.657 127.458C288.382 126.024 319.354 137.857 342.877 158.288C347.25 162.096 352.068 165.208 357.169 167.582C325.265 109.647 264.09 70.464 193.886 70.464C91.2122 70.5459 7.93119 154.194 7 257.74C7.04049 265.397 7.44535 273.012 8.13363 280.505C18.4982 374.921 97.6496 448.374 193.765 448.374C267.532 448.374 331.298 405.137 361.663 342.33H361.703Z"
                fill="url(#paint1_linear_780_150086)"
              />
            </g>
          </g>
          <defs>
            <linearGradient
              id="paint0_linear_780_150086"
              x1="48.3369"
              y1="-54.9458"
              x2="350.971"
              y2="387.942"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#20D3F7" />
              <stop offset="1" stopColor="#3232B8" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_780_150086"
              x1="184.372"
              y1="480.023"
              x2="184.372"
              y2="141.87"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#20D3F7" />
              <stop offset="1" stopColor="#3232B8" />
            </linearGradient>
            <clipPath id="clip0_780_150086">
              <rect width="512" height="512" fill="white" />
            </clipPath>
            <clipPath id="clip1_780_150086">
              <rect width="439.887" height="512" fill="white" transform="translate(7)" />
            </clipPath>
          </defs>
        </svg>
      </Box>
    );

    if (disabledLink) {
      return logo;
    }

    return (
      <Link component={RouterLink} to="/" sx={{ display: 'contents' }}>
        {logo}
      </Link>
    );
  }
);

export default Logo;
