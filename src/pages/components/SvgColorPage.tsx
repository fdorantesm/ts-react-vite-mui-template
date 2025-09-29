import { Box, Typography, Stack, Card, CardContent, CardHeader } from '@mui/material';
import { ComponentsLayout } from './ComponentsIndexPage';
import SvgColor from 'src/components/collections/svg-color';

const DEMO_COLORS = [
  '#1976d2', // primary
  '#ed6c02', // warning
  '#2e7d32', // success
  '#d32f2f', // error
  '#9c27b0', // purple
  '#00bcd4', // cyan
  '#ff5722', // deep orange
  '#795548', // brown
  '#607d8b', // blue grey
  '#000000', // black
];

export function SvgColorPage() {
  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          SvgColor
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Utility component for displaying SVG icons with custom colors using CSS masks.
        </Typography>

        <Stack spacing={4}>
          <Card>
            <CardHeader title="Basic Colors" />
            <CardContent>
              <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
                {DEMO_COLORS.map((color) => (
                  <Stack key={color} alignItems="center" spacing={1}>
                    <SvgColor
                      src="/vite.svg"
                      sx={{
                        width: 32,
                        height: 32,
                        color: color,
                      }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {color}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Different Sizes" />
            <CardContent>
              <Stack direction="row" spacing={3} alignItems="center">
                <Stack alignItems="center" spacing={1}>
                  <SvgColor
                    src="/vite.svg"
                    sx={{
                      width: 16,
                      height: 16,
                      color: 'primary.main',
                    }}
                  />
                  <Typography variant="caption">16x16</Typography>
                </Stack>
                <Stack alignItems="center" spacing={1}>
                  <SvgColor
                    src="/vite.svg"
                    sx={{
                      width: 24,
                      height: 24,
                      color: 'secondary.main',
                    }}
                  />
                  <Typography variant="caption">24x24</Typography>
                </Stack>
                <Stack alignItems="center" spacing={1}>
                  <SvgColor
                    src="/vite.svg"
                    sx={{
                      width: 32,
                      height: 32,
                      color: 'success.main',
                    }}
                  />
                  <Typography variant="caption">32x32</Typography>
                </Stack>
                <Stack alignItems="center" spacing={1}>
                  <SvgColor
                    src="/vite.svg"
                    sx={{
                      width: 48,
                      height: 48,
                      color: 'warning.main',
                    }}
                  />
                  <Typography variant="caption">48x48</Typography>
                </Stack>
                <Stack alignItems="center" spacing={1}>
                  <SvgColor
                    src="/vite.svg"
                    sx={{
                      width: 64,
                      height: 64,
                      color: 'error.main',
                    }}
                  />
                  <Typography variant="caption">64x64</Typography>
                </Stack>
              </Stack>
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Theme Colors" />
            <CardContent>
              <Stack direction="row" spacing={3} alignItems="center" flexWrap="wrap" useFlexGap>
                <Stack alignItems="center" spacing={1}>
                  <SvgColor
                    src="/vite.svg"
                    sx={{
                      width: 32,
                      height: 32,
                      color: 'primary.main',
                    }}
                  />
                  <Typography variant="caption">Primary</Typography>
                </Stack>
                <Stack alignItems="center" spacing={1}>
                  <SvgColor
                    src="/vite.svg"
                    sx={{
                      width: 32,
                      height: 32,
                      color: 'secondary.main',
                    }}
                  />
                  <Typography variant="caption">Secondary</Typography>
                </Stack>
                <Stack alignItems="center" spacing={1}>
                  <SvgColor
                    src="/vite.svg"
                    sx={{
                      width: 32,
                      height: 32,
                      color: 'info.main',
                    }}
                  />
                  <Typography variant="caption">Info</Typography>
                </Stack>
                <Stack alignItems="center" spacing={1}>
                  <SvgColor
                    src="/vite.svg"
                    sx={{
                      width: 32,
                      height: 32,
                      color: 'success.main',
                    }}
                  />
                  <Typography variant="caption">Success</Typography>
                </Stack>
                <Stack alignItems="center" spacing={1}>
                  <SvgColor
                    src="/vite.svg"
                    sx={{
                      width: 32,
                      height: 32,
                      color: 'warning.main',
                    }}
                  />
                  <Typography variant="caption">Warning</Typography>
                </Stack>
                <Stack alignItems="center" spacing={1}>
                  <SvgColor
                    src="/vite.svg"
                    sx={{
                      width: 32,
                      height: 32,
                      color: 'error.main',
                    }}
                  />
                  <Typography variant="caption">Error</Typography>
                </Stack>
              </Stack>
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Code Example" />
            <CardContent>
              <Box
                component="pre"
                sx={{
                  backgroundColor: 'grey.100',
                  p: 2,
                  borderRadius: 1,
                  overflow: 'auto',
                  fontFamily: 'monospace',
                  fontSize: '0.875rem',
                }}
              >
                {`import SvgColor from 'src/components/collections/svg-color';

// Basic usage
<SvgColor src="/path/to/icon.svg" />

// Custom size and color
<SvgColor 
  src="/path/to/icon.svg" 
  sx={{ 
    width: 32, 
    height: 32, 
    color: 'primary.main' 
  }} 
/>

// With custom hex color
<SvgColor 
  src="/path/to/icon.svg" 
  sx={{ 
    width: 24, 
    height: 24, 
    color: '#1976d2' 
  }} 
/>`}
              </Box>
            </CardContent>
          </Card>
        </Stack>
      </Box>
    </ComponentsLayout>
  );
}
