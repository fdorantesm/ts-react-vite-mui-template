# React + TypeScript + Vite + Material-UI Template

This template provides a comprehensive setup for building modern React applications with TypeScript, Vite, and Material-UI components. It includes HMR (Hot Module Replacement), ESLint configuration, and a complete UI component library.

## Quick Start

### Prerequisites
- [Bun](https://bun.sh/) (recommended) or Node.js 18+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd ts-react-vite-mui-template

# Install dependencies with bun
bun install
```

### Development

```bash
# Start development server
bun dev

# Build for production
bun run build

# Preview production build
bun run preview

# Lint code
bun run lint
```

## Features

- ⚡ **Vite** - Fast build tool and development server
- ⚛️ **React 19** - Latest React version with new features
- 🎨 **Material-UI** - Complete UI component library
- 📝 **TypeScript** - Type safety and better developer experience
- 🔧 **ESLint** - Code linting and formatting
- 🎯 **React Router** - Client-side routing
- 📱 **Responsive Design** - Mobile-first approach
- 🎨 **Theme System** - Customizable Material-UI themes
- 📊 **Charts & Data Visualization** - Built-in chart components
- 🖼️ **Image Components** - Optimized image handling
- 📝 **Forms** - React Hook Form integration
- 🗂️ **File Management** - File upload and management components

## Vite Plugins

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
