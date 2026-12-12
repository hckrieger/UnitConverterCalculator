import { defineConfig } from 'vite'
import { singleFileOffline } from 'vite-plugin-singlefile-offline'
import pluginPurgeCss from "vite-plugin-purgecss-updated-v5";

export default defineConfig({
  plugins: [
    singleFileOffline(),
    pluginPurgeCss()
  ],
  build: {
    sourcemap: true,
  }
})


