import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react(),
    tailwindcss()
  ],
  resolve: {
    // The static-page generator selects this split entry only for Experiences,
    // then rebuilds the original eager entry for all other route documents.
    alias: command === 'build' && process.env.HA_HOME_ENTRY_BUILD !== '1' ? [{
      find: /^\.\/components\/Home(?:\.tsx)?$/,
      replacement: fileURLToPath(new URL('./src/routes/HomePage.tsx', import.meta.url)),
    }] : [],
  },
  build: { manifest: true },
}))
