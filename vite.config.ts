import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    // @ottimo/components is a sibling checkout with its own React
    // devDependency; without dedupe its hooks (TextField useId) bind
    // to a second React copy and crash hydration.
    dedupe: ['react', 'react-dom'],
  },
  server: {
    port: 5174,
  },
  build: {
    outDir: 'dist',
  },
})