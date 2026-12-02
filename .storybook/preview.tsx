import { definePreview } from '@storybook/nextjs-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { inter } from '../src/app/fonts';
import '../src/app/globals.css';

// next/font gives the font variable as a class that layout.tsx puts on <html>;
// Storybook has no layout, so the same class is added here.
if (typeof document !== 'undefined') {
  document.documentElement.classList.add(inter.variable);
}

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});
