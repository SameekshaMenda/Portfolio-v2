import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  // Ensure the base is set to the root
  base: '/', 
  plugins: [react()],
})