import type { BundlerConfig } from './options.ts'

export interface ConfigLoader {
  options: BundlerConfig
  path: string
}
