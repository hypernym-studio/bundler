import {
  defineConfig,
  defaultConfig,
  type OxlintConfig,
} from '@hypernym/oxlint-config'

const config: OxlintConfig = defineConfig(defaultConfig)

export { config as default }
