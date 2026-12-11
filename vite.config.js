import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base relatif : le build fonctionne tel quel sur GitHub Pages comme sur Vercel.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
