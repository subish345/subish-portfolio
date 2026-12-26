import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves this repository at https://subish345.github.io/subish-portfolio/
// Override with VITE_BASE_PATH='/' if deploying to a custom root domain.
const base = process.env.VITE_BASE_PATH ?? '/subish-portfolio/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
})
