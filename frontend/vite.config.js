import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Always use 5173 so it matches CLIENT_URL in the backend
  server: { port: 5173, strictPort: true },
});
