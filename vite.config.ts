 
import path from 'path';
import { defineConfig } from 'vite';
import checker from 'vite-plugin-checker';
import react from '@vitejs/plugin-react-swc';

// Use process.cwd() for the project root directory in Vite config
const __dirname = process.cwd();

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    checker({
      typescript: true,
      overlay: {
        initialIsOpen: false,
      },
    }),
  ],
  resolve: {
    alias: [
      // Existing alias for react-skill-icons
      {
        find: '@fdorantesm/react-skill-icons',
        replacement: path.resolve(
          __dirname,
          'node_modules/@fdorantesm/react-skill-icons/dist/index.js'
        ),
      },
      // Alias for src directory
      {
        find: '@',
        replacement: path.resolve(__dirname, 'src'),
      },
      {
        find: 'src',
        replacement: path.resolve(__dirname, 'src'),
      },
    ],
  },
  build: {
    modulePreload: false,
    target: 'esnext',
    // Use terser to minify assets for smaller bundles
    minify: 'terser',
    terserOptions: {
      compress: {
        // drop console.* calls in production
        drop_console: true,
        drop_debugger: true,
      },
      format: {
        comments: false,
      },
    },
    cssCodeSplit: true,
    // Split large vendor libraries into separate chunks to reduce initial bundle size
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!/node_modules[/\\]/.test(id)) return undefined;

          // Prefer explicit common splits
          if (/node_modules[/\\]react($|[/\\])/.test(id)) return 'vendor-react';
          if (/node_modules[/\\]react-dom($|[/\\])/.test(id)) return 'vendor-react-dom';

          // MUI subpackages - split into smaller chunks
          if (/node_modules[/\\]@mui[/\\]material($|[/\\])/.test(id)) return 'vendor-mui-material';
          if (/node_modules[/\\]@mui[/\\]icons-material($|[/\\])/.test(id))
            return 'vendor-mui-icons';
          if (/node_modules[/\\]@mui[/\\]x-/.test(id)) return 'vendor-mui-x';
          if (/node_modules[/\\]@mui[/\\]lab($|[/\\])/.test(id)) return 'vendor-mui-lab';
          if (/node_modules[/\\]@mui[/\\](styles|system|utils)($|[/\\])/.test(id))
            return 'vendor-mui-utils';

          // Handle emotion separately
          if (/node_modules[/\\]@?emotion($|[/\\])/.test(id)) return 'vendor-emotion';

          // Handle react-router
          if (/node_modules[/\\]react-router($|[/\\])/.test(id)) return 'vendor-react-router';
          if (/node_modules[/\\]react-router-dom($|[/\\])/.test(id))
            return 'vendor-react-router-dom';

          // Handle skill icons
          if (/node_modules[/\\]@fdorantesm[/\\]react-skill-icons($|[/\\])/.test(id))
            return 'vendor-skill-icons';

          // highlight.js, quill, xlsx are large single packages - keep them separate
          if (/node_modules[/\\]highlight\.js($|[/\\])/.test(id)) return 'vendor-highlight';
          if (/node_modules[/\\]quill($|[/\\])/.test(id)) return 'vendor-quill';
          if (/node_modules[/\\]xlsx($|[/\\])/.test(id)) return 'vendor-xlsx';

          // Extract the package root name from node_modules path
          const after = id.split(/node_modules[/\\]/).pop() || '';
          const parts = after.split(/[/\\]/);
          let pkg = parts[0] || 'misc';
          // Handle scoped packages like @scope/name
          if (pkg && pkg.startsWith('@') && parts[1]) {
            pkg = `${pkg}/${parts[1]}`;
          }

          // Special handling for highlight.js: shard language files into letter buckets
          if (pkg === 'highlight.js') {
            // match paths like highlight.js/lib/languages/javascript.js
            const langMatch = after.match(/highlight\.js[/\\]lib[/\\]languages[/\\]([^/\\]+)\.js$/);
            if (langMatch && langMatch[1]) {
              const lang = langMatch[1].replace(/[\\/@]/g, '_');
              // Use first letter to shard into 26 buckets to avoid single huge chunk
              const first = (lang[0] || 'x').toLowerCase().replace(/[^a-z0-9]/, 'x');
              return `vendor-highlight-${first}`;
            }

            // core or other modules
            if (
              /highlight\.js[/\\]lib[/\\]core/.test(after) ||
              /highlight\.js[/\\]lib[/\\]index/.test(after)
            ) {
              return 'vendor-highlight-core';
            }

            // fallback for other highlight files: put in a small misc highlight chunk
            if (after.includes('highlight.js')) {
              return 'vendor-highlight-misc';
            }
          }

          // Sanitize chunk name for other packages
          const chunkName = `vendor-${pkg.replace(/[\\/@]/g, '_')}`;
          return chunkName;
        },
      },
    },
    // Warn if chunks exceed this size (in kB)
    chunkSizeWarningLimit: 700,
  },
  server: {
    port: 3000, // Changed from 80 to 3000 for better development experience
  },
  preview: {
    port: 3000, // Changed from 80 to 3000 for better development experience
  },
});
