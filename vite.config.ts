import { defineConfig, loadEnv } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import path from 'path'
import inject from '@rollup/plugin-inject'
import tailwindcss from '@tailwindcss/vite'

const rootPath = process.cwd()
const srcPath = path.resolve(rootPath, 'src')

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, rootPath)

  return {
    server: {
      port: 3000,
      open: true,
    },
    define: { title: JSON.stringify(env.VITE_TITLE), description: JSON.stringify(env.VITE_DESCRIPTION) },
    resolve: {
      alias: {
        '@': srcPath,
      },
    },
    plugins: [
      tailwindcss(),
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      inject({
        modules: {
          $: [path.join(srcPath, 'common'), '*'],
        },
        include: ['**/*.ts', '**/*.tsx'],
      }),
    ],
  }
})
