import { defineConfig } from 'vite';

// Used only by Storybook (see core.builder in main.ts).
// Storybook is built into public/storybook, so Vite must not copy public into it.
export default defineConfig({
  publicDir: false,
});
