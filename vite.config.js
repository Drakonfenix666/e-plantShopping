import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'

// base con el nombre del repoaitorio 
export default defineConfig({
  plugins: [react()],
  base: '/e-plantShopping/',
})
