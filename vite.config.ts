import { defineConfig } from 'vite'
import { singleFileOffline } from 'vite-plugin-singlefile-offline'
import pluginPurgeCss from "vite-plugin-purgecss-updated-v5";
import postcss from '@vituum/vite-plugin-postcss'

export default defineConfig({
  plugins: [
    singleFileOffline(),
    pluginPurgeCss(),
    postcss()
  ],
  build: {
    sourcemap: true,
  }
})


