import { resolve } from 'path'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
    build: {
      rollupOptions: {
        input: { index: resolve(__dirname, 'src/main/index.ts') }
      }
    }
  },
  preload: {
    plugins: [externalizeDepsPlugin()],
    build: {
      rollupOptions: {
        input: {
          // Editor preload — exposes window.api with IPC helpers.
          index: resolve(__dirname, 'src/preload/index.ts'),
          // Game-mode preload — exposes window.__GAME_DATA__ from a sibling
          // gameData.json. Used when the editor exe is launched as an
          // exported game.
          game: resolve(__dirname, 'src/preload/game.ts')
        }
      }
    }
  },
  renderer: {
    resolve: {
      alias: {
        '@renderer': resolve(__dirname, 'src/renderer'),
        '@types': resolve(__dirname, 'src/renderer/types')
      }
    },
    plugins: [react()]
  }
})
