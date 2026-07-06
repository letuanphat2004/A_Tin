import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { cloudflare } from "@cloudflare/vite-plugin";

// Enable React support in the Vite development server.
export default defineConfig({
  plugins: [react(), cloudflare()],
})