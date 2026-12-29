import { defineConfig } from 'vite';

export default defineConfig({
  base: '/warhammer-40k-chronology/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('src/data/catalog.json')) return 'data-catalog';
          if (id.includes('src/data/majorShifts.json')) return 'data-shifts';
          return undefined;
        }
      }
    }
  },
  server: {
    port: 4174,
    strictPort: false
  }
});
