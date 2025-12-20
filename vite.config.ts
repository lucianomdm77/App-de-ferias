
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // Definimos apenas a API_KEY para o frontend de forma segura
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY)
  },
  build: {
    // Garante que o build continue mesmo com avisos pequenos
    chunkSizeWarningLimit: 1000,
  }
});
