# Blog Front-End

A modern blog application built with React, TypeScript, and Vite. This front-end connects to a backend API to fetch and manage blog posts, comments, and user interactions.

## Features

- 📝 View and read blog posts
- 🏷️ Filter posts by tags
- 🔍 Search functionality
- 👍 Like posts
- 💬 Add comments
- 📱 Responsive design

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A running backend server (see Backend Setup section)

## Getting Started

### 1. Installation

```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit the `.env` file to point to your backend API:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

### 3. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Backend API Requirements

The frontend expects the backend to provide the following endpoints:

- `GET /api/posts` - Get all blog posts
- `GET /api/posts?tag={tag}` - Get posts filtered by tag
- `GET /api/posts/search?q={query}` - Search posts
- `POST /api/posts/:id/like` - Like a post
- `POST /api/posts/:id/comments` - Add a comment

### Expected Data Format

**BlogPost:**

```typescript
{
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  publishDate: Date;
  tags: string[];
  likes: number;
  comments: Comment[];
}
```

**Comment:**

```typescript
{
  id: string;
  author: string;
  content: string;
  timestamp: Date;
}
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/        # React components
│   ├── BlogList.tsx
│   ├── BlogPost.tsx
│   ├── CommentSection.tsx
│   ├── Header.tsx
│   └── TagList.tsx
├── services/         # API service layer
│   └── api.ts
├── types/           # TypeScript type definitions
│   └── index.ts
└── App.tsx          # Main application component
```

## Technologies Used

- React 18
- TypeScript
- Vite
- CSS3

## React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
