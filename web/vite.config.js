import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { port: 5173, strictPort: true },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          choreography: ['gsap', 'gsap/ScrollTrigger', 'gsap/SplitText', 'lenis'],
          gestures: ['motion/react'],
        },
      },
    },
  },
})
