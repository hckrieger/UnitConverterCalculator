import { defineConfig } from 'vite'
import { singleFileOffline } from 'vite-plugin-singlefile-offline'

export default defineConfig({
  plugins: [singleFileOffline()],
  build: {
    sourcemap: true,
  },
})
