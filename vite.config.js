import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Set base to your GitHub repo name: /hindhu-portfolio/
// Change this to match your exact GitHub repository name
export default defineConfig({
  plugins: [react()],
  base: '/hindhu-portfolio/',
})
