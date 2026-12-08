import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { ViteMinifyPlugin } from 'vite-plugin-minify'

export default defineConfig({
  plugins: [
    react({ compiler: true }),
    ViteMinifyPlugin({})
  ],
  server: {
    port: 8080,
  },
  build: {
    outDir: 'build',
    rollupOptions: {
      input: '/index.html',
    },
  },
  base: './'
})
