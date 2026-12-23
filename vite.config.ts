import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // One HTML file per page; each is served at its folder's path.
  build: {
    rolldownOptions: {
      input: ['index.html', 'music-software/index.html'],
    },
  },
})
