import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/bilsem-radyo/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
})
