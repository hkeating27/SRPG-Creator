import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// Builds the standalone game runtime from src/game-runtime/.
// Output: out-game/ — a self-contained static folder with index.html,
// assets/, etc. The editor's export pipeline copies this folder to the
// user's chosen destination and injects window.__GAME_DATA__ into index.html.
//
// `base: './'` makes asset URLs relative so the bundle works when opened
// directly via file:// or moved into a subfolder.
export default defineConfig({
  root: resolve(__dirname, 'src/game-runtime'),
  base: './',
  build: {
    outDir: resolve(__dirname, 'out-game'),
    emptyOutDir: true,
    target: 'es2020',
    rollupOptions: {
      input: resolve(__dirname, 'src/game-runtime/index.html'),
    },
  },
  plugins: [react()],
})
