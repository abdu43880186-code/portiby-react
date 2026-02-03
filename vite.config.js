import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/portiby-react/', // IMPORTANT: Replace 'portiby-react' with your GitHub repository name if it's different
})
