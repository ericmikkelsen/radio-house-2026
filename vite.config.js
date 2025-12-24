import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        library: resolve(__dirname, 'library/index.html'),
        upload: resolve(__dirname, 'upload/index.html'),
        broadcast: resolve(__dirname, 'broadcast/index.html'),
      },
    },
  },
})
