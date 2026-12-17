import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev
export default defineConfig(({ command }) => ({
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
  base: command === 'serve' ? '/' : '/karthik-tech.github.io/',
}))