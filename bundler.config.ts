import { defineConfig, externals } from './src/config.ts'
import { replacePlugin } from './src/plugins/index.ts'
import pkg from './package.json' with { type: 'json' }
import type { BundlerConfig } from '#types/options.ts'

const config: BundlerConfig = defineConfig({
  entries: [
    {
      input: './src/bin/build.ts',
      output: './dist/build/index.js',
      externals: [...externals, '#plugins'],
      paths: [{ find: '#plugins', replacement: '../plugins/index.js' }],
    },
    {
      input: './src/index.ts',
      externals: [...externals, '#bin/build'],
      paths: [{ find: '#bin/build', replacement: './build/index.js' }],
    },
    { dts: './src/types/index.ts', output: './dist/index.d.ts' },
    { input: './src/plugins/index.ts' },
    {
      dts: './src/plugins/types/index.ts',
      output: './dist/plugins/index.d.ts',
    },
    {
      input: './src/bin/index.ts',
      externals: [...externals, './build.ts'],
      paths: [{ find: './build.ts', replacement: '../build/index.js' }],
      plugins: [replacePlugin({ __version: pkg.version })],
    },
  ],
})

export { config as default }
