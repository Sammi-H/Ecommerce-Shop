import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages publiceras under /Ecommerce-Shop/, så bygget måste använda den basen.
  base: '/Ecommerce-Shop/',
  plugins: [react()], 
})
