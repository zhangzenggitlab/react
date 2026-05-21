import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import inject from '@rollup/plugin-inject'
import tailwindcss from '@tailwindcss/vite'
import viteCompression from 'vite-plugin-compression'
import { createInjectModules } from './build/inject-modules'
import { vendorChunks } from './build/vendor-chunks'

const rootPath = process.cwd()
const srcPath = path.resolve(rootPath, 'src')
const injectModules = createInjectModules(srcPath)

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, rootPath)

  return {
    server: {
      port: 3000,
      open: true,
    },
    define: {
      TITLE: JSON.stringify(env.VITE_TITLE),
      DESCRIPTION: JSON.stringify(env.VITE_DESCRIPTION),
      API_URL: JSON.stringify(env.VITE_API_URL),
    },
    resolve: {
      alias: {
        '@': srcPath,
      },
    },
    build: {
      minify: 'esbuild',
      esbuild: {
        drop: ['console', 'debugger'],
      },
      sourcemap: false,
      cssCodeSplit: true,
      chunkSizeWarningLimit: 800,
      rolldownOptions: {
        transform: {
          inject: {
            ...injectModules,
          },
        },
        output: {
          manualChunks: vendorChunks,
        },
      },
    },
    plugins: [
      tailwindcss(),
      react(),
      ...(mode === 'development'
        ? [
            inject({
              modules: injectModules,
              include: ['**/*.ts', '**/*.tsx'],
            }),
          ]
        : []),
      viteCompression({
        algorithm: 'gzip',
        ext: '.gz',
        deleteOriginFile: false,
      }),
      viteCompression({
        algorithm: 'brotliCompress',
        ext: '.br',
        deleteOriginFile: false,
      }),
    ],
  }
})
