import { fileURLToPath, URL } from 'node:url'

import vue from '@vitejs/plugin-vue'
import { defineConfig, loadEnv } from 'vite'
import { viteMockServe } from 'vite-plugin-mock'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      vue(),
      viteMockServe({
        mockPath: 'src/mock/api',
        localEnabled: true,
        prodEnabled: false,
        injectCode: `
import { setupProdMockServer } from '../src/mock/server';
setupProdMockServer();
        `
      })
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    server: {
      port: 5173,
      proxy: env.VITE_BASE_API?.startsWith('http')
        ? {
            [env.VITE_BASE_API]: {
              target: env.VITE_BASE_API,
              changeOrigin: true
            }
          }
        : undefined
    }
  }
})
