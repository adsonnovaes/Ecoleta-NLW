import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
  build: {
    // mantém a mesma pasta de saída do Create React App
    outDir: 'build',
  },
});
