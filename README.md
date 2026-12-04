<h1 align="center">@hypernym/bundler</h1>

<p align="center">ESM & TS module bundler.</p>

<p align="center">
  <a href="https://github.com/hypernym-studio/bundler">Repository</a>
  <span>|</span>
  <a href="https://www.npmjs.com/package/@hypernym/bundler">Package</a>
  <span>|</span>
  <a href="https://github.com/hypernym-studio/bundler/releases">Releases</a>
  <span>|</span>
  <a href="https://github.com/hypernym-studio/bundler/discussions">Discussions</a>
</p>

<br>

<pre align="center">pnpm add -D @hypernym/bundler</pre>

<br>

## Features

- Powered by Rolldown
- Allows Advanced Customization
- Provides a Powerful Hooking System
- Exports Fully Optimized Code
- Follows Modern Practice
- Written in TypeScript
- Built-in Type Declarations
- API-Friendly

## Quick Start

1. Create a `bundler.config.ts` file at the root of your project:

```ts
// bundler.config.ts

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  // ...
})

export { config as default }
```

2. Specify the bundle's entry points:

> See all [options](./src/types/options.ts).

```ts
// bundler.config.ts

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  entries: [
    { input: './src/index.ts' },
    { dts: './src/types/index.ts' },
    {
      input: './src/utils/index.ts',
      output: './dist/utils/utils.min.js',
      minify: true,
    },
    // ...
  ],
})

export { config as default }
```

3. Build via commands:

```sh
# pnpm
pnpm hyperbundler

# npm
npx hyperbundler
```

## Config

`Hyperbundler` automatically detects custom configuration from the project root that can override or extend the build behavior.

Configuration file also accepts `.js`, `.mjs`, `.ts`, `.mts` formats.

```ts
// bundler.config.{js,mjs,ts,mts}

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  // ...
})

export { config as default }
```

### Custom path

Set a custom config path via the CLI command:

```sh
# pnpm
pnpm hyperbundler --config hyper.config.ts

# npm
npx hyperbundler --config hyper.config.ts
```

## Formats

During transformation, file formats are automatically resolved, and in most cases, no additional configuration is required.

The default module environment for generated files is `esm`, which means output files will have a `.js` extension unless otherwise specified. For TypeScript declarations, the corresponding extension will be `.d.ts`.

Formats can also be explicitly specified for each entry, if needed.

### Inputs

Default transformation behavior for all `chunk` entries:

- `./srcDir/file.js` → `./outDir/file.js`
- `./srcDir/file.mjs` → `./outDir/file.js`
- `./srcDir/file.ts` → `./outDir/file.js`
- `./srcDir/file.mts` → `./outDir/file.js`

### Declarations

Default transformation behavior for all `dts` entries:

- `./srcDir/file.ts` → `./outDir/file.d.ts`

## entries

- Type: `EntryOptions[]`

Specifies the bundle's entry points.

It allows you to manually set all build entries and adjust options for each one individually.

```ts
// bundler.config.ts

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  entries: [
    { input: './src/index.ts' }, // outputs './dist/index.js'
    { dts: './src/types.ts' }, // outputs './dist/types.d.ts'
    // ...
  ],
})

export { config as default }
```

## input

Automatically transforms `chunks` for production.

```ts
// bundler.config.ts

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  entries: [
    { input: './src/index.ts' }, // outputs './dist/index.js'
    {
      input: './src/index.ts',
      output: './out/index.js', // outputs './out/index.js'
    },
  ],
})

export { config as default }
```

## dts

Builds TypeScript `declaration` files (`.d.ts`) for production.

Default `dts` generator used to produce declaration files is `oxc`, which generates files extremely fast in just a few milliseconds.

Available generators are:

- `'tsc'` supports the full TypeScript type system.
- `'oxc'` is faster but requires code compatible with [`isolatedDeclarations`](https://www.typescriptlang.org/tsconfig/#isolatedDeclarations).
- `'tsgo'` uses the experimental TypeScript Go API.
- `'tsrs'` uses the highly experimental [tsrs](https://github.com/oxc-project/tsrs)
  API, a Rust port of TypeScript Go. Only the latest `tsrs` release is
  supported.

```ts
import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  entries: [
    { dts: './src/types.ts' }, // outputs './dist/types.d.ts'
    {
      dts: './src/types.ts',
      output: './out/types.d.ts', // outputs './out/types.d.ts'
      generator: 'tsc', // specifies `tsc` generator
    },
  ],
})

export { config as default }
```

## copy

Copies either a single `file` or an entire `directory` structure from the source to the destination, including all subdirectories and files.

This is especially useful for transferring assets that don't require any transformation, just a straightforward copy-paste operation.

```ts
// bundler.config.ts

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  entries: [
    {
      // copies a single file
      copy: './src/path/file.ts', // outputs './dist/path/file.ts'
    },
    {
      // copies a single file
      copy: './src/path/file.ts',
      output: './dist/subdir/custom-file-name.ts',
    },
    {
      // copies the entire directory
      copy: './src/path/srcdir',
      output: './dist/outdir',
    },
  ],
})

export { config as default }
```

## template

Specifies the content of the `template` file.

Provides the ability to dynamically inject template content during the build phase.

```ts
// bundler.config.ts

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'
import { name, version } from './package.json'

const config: BundlerConfig = defineConfig({
  entries: [
    {
      template: `// Package ${name} v${version} ...`,
      output: './dist/template.ts',
    },
  ],
})

export { config as default }
```

## outDir

- Type: `string | undefined`
- Default: `dist`

Specifies the output directory for production bundle.

```ts
// bundler.config.ts

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  outDir: './output',
})

export { config as default }
```

## externals

- Type: `(string | RegExp)[] | undefined`
- Default: `[/^node:/, /^@types/, /^@rollup/, /^@rolldown/, /^@hypernym/, /^rollup/, /^rolldown/, ...pkg.dependencies]`

Specifies the module IDs or regular expressions that match module IDs to be treated as external and excluded from the bundle.

The IDs and regular expressions provided in this option are applied globally across all entries.

```ts
// bundler.config.ts

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  externals: ['id-1', 'id-2', /regexp/],
})

export { config as default }
```

Alternatively, externals can be defined individually for each entry using the `entry.externals` property.

```ts
const config: BundlerConfig = defineConfig({
  entries: [
    {
      input: './src/index.ts',
      externals: ['id-1', 'id-2', /regexp/],
    },
  ],
})
```

## minify

- Type: `boolean | 'dce-only' | MinifyOptions | undefined`
- Default: `undefined`

Controls code minification for all `chunk` entries.

- `true` - Enable full minification including code compression and dead code elimination.
- `false` - Disable minification (default).
- `'dce-only'` - Only perform dead code elimination without code compression.
- `MinifyOptions` - Fine-grained control over minification settings.

```ts
// bundler.config.ts

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  minify: true,
})

export { config as default }
```

It can also be set per entry:

```ts
const config: BundlerConfig = defineConfig({
  entries: [
    {
      input: './src/index.ts',
      minify: true,
    },
  ],
})
```

## comments

- Type: `boolean | CommentsOptions | undefined`
- Default: `{ legal: true, annotation: true, jsdoc: false }`

Specifies which comments are preserved in the output.

- `true` - Preserve legal, annotation, and JSDoc comments.
- `false` - Strip all comments.
- `object` - Granular control over comment categories:
  - `legal` - `@license`, `@preserve`, `//!`, `/*!`.
  - `annotation` - `@__PURE__`, `@__NO_SIDE_EFFECTS__`, `@vite-ignore`.
  - `jsdoc` - JSDoc comments.

```ts
// bundler.config.ts

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  comments: true,
})

export { config as default }
```

## Hooks

List of lifecycle hooks that are called at various phases:

| Name                                    | Description                                                      |
| --------------------------------------- | ---------------------------------------------------------------- |
| [`bundle:start`](#bundlestart)          | Called at the beginning of bundling.                             |
| [`build:start`](#buildstart)            | Called at the beginning of building.                             |
| [`build:entry:start`](#buildentrystart) | Called on each entry just before the build process.              |
| [`build:entry:end`](#buildentryend)     | Called on each entry right after the build process is completed. |
| [`build:end`](#buildend)                | Called right after building is complete.                         |
| [`bundle:end`](#bundleend)              | Called right after bundling is complete.                         |

### bundle:start

- Type: `(config: BundlerConfig) => void | Promise<void> | undefined`
- Default: `undefined`

Called at the beginning of bundling.

```ts
// bundler.config.ts

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  hooks: {
    'bundle:start': async (config) => {
      // ...
    },
  },
})

export { config as default }
```

### build:start

- Type: `(config: BundlerConfig, stats: BuildStats) => void | Promise<void> | undefined`
- Default: `undefined`

Called at the beginning of building.

```ts
// bundler.config.ts

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  hooks: {
    'build:start': async (config, stats) => {
      // ...
    },
  },
})

export { config as default }
```

### build:entry:start

- Type: `(entry: BuildEntryOptions, stats: BuildEntryStats) => void | Promise<void> | undefined`
- Default: `undefined`

Called on each entry just before the build process.

Provides the ability to customize entry options before they are passed to the next phase.

```ts
// bundler.config.ts

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'
import { plugin1, plugin2 } from './src/utils/plugins.js'

const config: BundlerConfig = defineConfig({
  hooks: {
    'build:entry:start': async (entry, stats) => {
      // ...
    },
  },
})

export { config as default }
```

### build:entry:end

- Type: `(entry: BuildEntryOptions, stats: BuildEntryStats) => void | Promise<void> | undefined`
- Default: `undefined`

Called on each entry right after the build process is completed.

```ts
// bundler.config.ts

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  hooks: {
    'build:entry:end': async (entry, stats) => {
      // ...
    },
  },
})

export { config as default }
```

### build:end

- Type: `(config: BundlerConfig, stats: BuildStats) => void | Promise<void> | undefined`
- Default: `undefined`

Called right after building is complete.

```ts
// bundler.config.ts

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  hooks: {
    'build:end': async (config, stats) => {
      // ...
    },
  },
})

export { config as default }
```

### bundle:end

- Type: `(config: BundlerConfig) => void | Promise<void> | undefined`
- Default: `undefined`

Called right after bundling is complete.

```ts
// bundler.config.ts

import { defineConfig, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  hooks: {
    'bundle:end': async (config) => {
      // ...
    },
  },
})

export { config as default }
```

## Utils

### externals

List of global default patterns for external module identifiers.

```ts
import { defineConfig, externals, type BundlerConfig } from '@hypernym/bundler'

const config: BundlerConfig = defineConfig({
  entries: [
    {
      input: './src/index.ts',
      externals: [...externals, 'id', /regexp/],
    },
  ],
})

export { config as default }
```

## Plugins

Provides built-in plugins that can be used out of the box and additionally customized as needed.

```ts
import {
  aliasPlugin,
  jsonPlugin,
  replacePlugin,
  dts,
  outputPaths,
  //...
} from '@hypernym/bundler/plugins'
```

## Programmatic

### build

- Type: `function build(config: BundlerConfig): Promise<BuildStats>`

```ts
import { build } from '@hypernym/bundler'

await build({
  entries: [{ input: './src/index.ts' }],
  // ...
})
```

## CLI

### config

Specifies the path to the `bundler` custom config file.

```sh
# pnpm
pnpm hyperbundler --config hyper.config.js

# npm
npx hyperbundler --config hyper.config.js
```

### cwd

Specifies the path to the project root (current working directory).

```sh
# pnpm
pnpm hyperbundler --cwd ./custom-dir

# npm
npx hyperbundler --cwd ./custom-dir
```

### tsconfig

Specifies the path to the `tsconfig` file.

By default, if the file `tsconfig.json` exists in the project root, it will be used as the default config file.

```sh
# pnpm
pnpm hyperbundler --tsconfig tsconfig.json

# npm
npx hyperbundler --tsconfig tsconfig.json
```

## License

Developed in 🇭🇷 Croatia.

Copyright © Ivo Dolenc.

Licensed under the [MIT](LICENSE.txt) License.
