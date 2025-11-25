
import { resolve } from 'node:path'
import { defineConfig } from 'vite';
import solidPlugin from 'vite-plugin-solid';
import UnoCSS from 'unocss/vite'
import { presetWebFonts, presetIcons, presetWind4, presetAttributify } from 'unocss'

export default defineConfig(({ mode }) => {
  return {
    plugins: [
      solidPlugin(),
      UnoCSS({
        presets: [
          presetWind4(),
          presetAttributify(),
          presetIcons({
            extraProperties: {
              'display': 'inline-block',
              'vertical-align': 'middle',
            },
          }),
        ],
      }),
      presetWebFonts({
        provider: 'google',
        fonts: {
          sans: 'Barlow',
          mono: [ 'Fira Code' ],
        },
      }),
    ],
    server: {
      port: 3000,
    },
    resolve: {
      alias: {
        "@": resolve(__dirname, "./src")
      }
    },
    assetsInclude: [ 
      '**/*.png',
      '**/*.svg',
      '**/*.ico',
      '**/*.json',
    ],
    build: {
      minify: mode === 'production',
      lib: {
        entry: {
          jaxxer: resolve(__dirname, 'src/index.jsx'),
          jaxxer_worker: resolve(__dirname, 'src/background.js')
        },
        name: 'jaxxer',
        formats: ['es']
      },
      target: 'esnext',
      rollupOptions: {
        output: {
          dir: 'ext/src',
          entryFileNames: '[name].[format].js',
          assetFileNames: 'assets/[name].[ext]',
          chunkFileNames: "chunk.js",
          manualChunks: undefined,
        }
      }
    },
  }
});
