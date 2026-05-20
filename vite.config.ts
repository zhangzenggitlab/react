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
  const isDev = mode === 'development'

  return {
    server: {
      port: 3000,
      open: true,
    },
    define: {
      TITLE: JSON.stringify(env.VITE_TITLE),
      DESCRIPTION: JSON.stringify(env.VITE_DESCRIPTION),
      API_URL: JSON.stringify(env.VITE_API_URL ?? 'http://node-api.zzyun.xin'),
    },
    resolve: {
      alias: {
        '@': srcPath,
      },
    },
    build: {
      rolldownOptions: {
        transform: {
          inject: {
            $: [path.join(srcPath, 'common'), '*'],
          },
        },
      },
    },
    plugins: [
      tailwindcss(),
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      ...(isDev
        ? [
            inject({
              modules: {
                $: [path.join(srcPath, 'common'), '*'],
              },
              include: ['**/*.ts', '**/*.tsx'],
            }),
          ]
        : []),
    ],
  }
})
