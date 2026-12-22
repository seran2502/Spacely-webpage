import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// "npm run build" makes the normal site in dist/. "npm run build:single" makes one HTML file in dist-single/.
export default defineConfig(({ mode }) => {
  const single = mode === 'single';
  return {
    base: './',
    plugins: [react(), ...(single ? [viteSingleFile()] : [])],
    build: { outDir: single ? 'dist-single' : 'dist', assetsInlineLimit: single ? 1e9 : 4096, chunkSizeWarningLimit: 1500 },
    publicDir: single ? false : 'public',
  };
});
