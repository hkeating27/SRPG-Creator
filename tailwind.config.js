/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/renderer/**/*.{js,ts,jsx,tsx,html}',
    './src/game-runtime/**/*.{js,ts,jsx,tsx,html}',
  ],
  theme: {
    extend: {
      colors: {
        // Light theme (SRPG Studio-style)
        base: '#f5f5f5',       // app background
        panel: '#ececec',      // menu bar, toolbar, sidebars
        hover: '#dcdcdc',      // hover state on light surfaces
        border: '#bfbfbf',     // dividers
        accent: '#3b6fc5',     // primary blue
        'accent-hover': '#2f5da8',
        primary: '#1a1a1a',    // text on light surfaces
        muted: '#666666',      // secondary text
        success: '#2f8d5e',
        warning: '#c87a1f',
        danger: '#c33a3a',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
}
