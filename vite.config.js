import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react({
      // Configure Babel options within the plugin
      babel: {
        presets: ['@babel/preset-flow'],
      },
    }),
  ],
});
