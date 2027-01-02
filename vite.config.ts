import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { singleFileOffline } from 'vite-plugin-singlefile-offline'
import pluginPurgeCss from "vite-plugin-purgecss-updated-v5";

export default defineConfig({
  plugins: [
    //singleFileOffline(),
    //pluginPurgeCss(),
   // viteSingleFile()
  ],
  build: {
    sourcemap: true,
  }
})


