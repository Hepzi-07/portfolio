import { resolve } from 'node:path';

// https://vite.dev/config/
export default {
  server: {
    port: 3000,
    open: false
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        works: resolve(import.meta.dirname, 'works.html')
      }
    }
  }
};


