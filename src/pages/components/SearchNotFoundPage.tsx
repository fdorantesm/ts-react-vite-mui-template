import {
  Box,
  Typography,
  Stack,
  Card,
  CardContent,
  CardHeader,
  TextField,
  Button,
} from '@mui/material';
import { useState } from 'react';
import { ComponentsLayout } from './ComponentsIndexPage';
import SearchNotFound from 'src/components/collections/search-not-found';

export function SearchNotFoundPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [demoQuery, setDemoQuery] = useState('');

  const handleSearch = () => {
    setDemoQuery(searchQuery);
  };

  const handleClear = () => {
    setSearchQuery('');
    setDemoQuery('');
  };

  return (
    <ComponentsLayout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          SearchNotFound
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Component for displaying empty search results state with helpful messaging.
        </Typography>

        <Stack spacing={4}>
          <Card>
            <CardHeader title="Interactive Demo" />
            <CardContent>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <TextField
                    fullWidth
                    size="small"
                    label="Search query"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter a search term..."
                  />
                  <Button variant="contained" onClick={handleSearch}>
                    Search
                  </Button>
                  <Button variant="outlined" onClick={handleClear}>
                    Clear
                  </Button>
                </Stack>

                <Box
                  sx={{
                    p: 3,
                    border: '2px dashed',
                    borderColor: 'divider',
                    borderRadius: 2,
                    minHeight: 120,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <SearchNotFound query={demoQuery} />
                </Box>
              </Stack>
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="With Search Query" />
            <CardContent>
              <SearchNotFound query="react components" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Empty State (No Query)" />
            <CardContent>
              <SearchNotFound />
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Long Query Example" />
            <CardContent>
              <SearchNotFound query="very long search query that doesn't match anything in the database" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="With Custom Styling" />
            <CardContent>
              <SearchNotFound
                query="custom styled search"
                sx={{
                  p: 4,
                  bgcolor: 'primary.lighter',
                  borderRadius: 2,
                  border: '1px solid',
                  borderColor: 'primary.main',
                }}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Usage Examples" />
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
                {`import SearchNotFound from 'src/components/collections/search-not-found';

// Basic usage with search query
<SearchNotFound query="search term" />

// Empty state (no query provided)
<SearchNotFound />

// With custom styling
<SearchNotFound 
  query="search term" 
  sx={{ 
    p: 3, 
    bgcolor: 'background.neutral',
    borderRadius: 2 
  }} 
/>

// Common usage in search results
{searchResults.length === 0 && query && (
  <SearchNotFound query={query} />
)}

// Usage with conditional rendering
{!loading && searchResults.length === 0 && (
  <SearchNotFound 
    query={searchQuery} 
    sx={{ py: 4 }}
  />
)}`}
              </Box>
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Props API" />
            <CardContent>
              <Stack spacing={2}>
                <Typography variant="subtitle2">SearchNotFoundProps</Typography>
                <Box component="ul" sx={{ m: 0, pl: 3 }}>
                  <li>
                    <Typography variant="body2">
                      <strong>query?:</strong> <code>string</code> - The search query that returned
                      no results
                    </Typography>
                  </li>
                  <li>
                    <Typography variant="body2">
                      <strong>sx?:</strong> <code>SxProps&lt;Theme&gt;</code> - Custom styling using
                      MUI's sx prop
                    </Typography>
                  </li>
                </Box>

                <Typography variant="subtitle2" sx={{ mt: 2 }}>
                  Behavior
                </Typography>
                <Box component="ul" sx={{ m: 0, pl: 3 }}>
                  <li>
                    <Typography variant="body2">
                      When <code>query</code> is provided: Shows "Not Found" message with the search
                      term
                    </Typography>
                  </li>
                  <li>
                    <Typography variant="body2">
                      When no <code>query</code>: Shows "Please enter keywords" message
                    </Typography>
                  </li>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Box>
    </ComponentsLayout>
  );
}
