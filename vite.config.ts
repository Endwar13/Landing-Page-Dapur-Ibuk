import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    server: {
      port:4000,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
    watch: {
      usePolling: true,
      // 👇Tambahkan 2 baris ini:
      interval: 1000, 
      binaryModificationDelay: 500, 
      ignored: ['**/node_modules/**', '**/dist/**'],
    },    
  },
  };
});
