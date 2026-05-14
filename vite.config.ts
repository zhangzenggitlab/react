import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import path from 'path'
import inject from '@rollup/plugin-inject'

const rootPath = process.cwd()
const srcPath = path.resolve(rootPath, 'src')

// https://vite.dev/config/
export default defineConfig({
  server:{
    port:3000
  },
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    inject({
      modules: {
        $: [path.join(srcPath, 'common'), '*'],
      },
      include: ['**/*.ts', '**/*.tsx'],
    }),
  ],
})
