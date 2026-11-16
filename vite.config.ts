import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Fail the production build early instead of shipping a bundle that would
  // throw at runtime (and never silently point voters at localhost).
  if (mode === 'production') {
    const env = loadEnv(mode, process.cwd(), '')
    const base = env.VITE_API_BASE_URL?.trim() ?? ''
    if (!base || /localhost|127\.0\.0\.1/i.test(base)) {
      throw new Error('VITE_API_BASE_URL wajib diisi dengan URL produksi (bukan localhost)')
    }
  }

  return {
    plugins: [react()],
  }
})
