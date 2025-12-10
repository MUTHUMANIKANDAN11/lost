import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  css: {
    transformer: 'postcss', 
    postcss: false           // turn off lightningcss
  },
  esbuild: {
    legalComments: 'none'
  },
  build: {
    cssMinify: false,        // disable lightningcss minifier
  }
})
