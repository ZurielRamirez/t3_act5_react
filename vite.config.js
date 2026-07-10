import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // IMPORTANTE: debe coincidir EXACTAMENTE con el nombre del repositorio en GitHub
  base: '/t3_act5_react/',
})
