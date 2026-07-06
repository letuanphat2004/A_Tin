import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Enable React support in the Vite development server.
export default defineConfig({
  plugins: [react()],
})
