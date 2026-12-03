#!/usr/bin/env node

import { createArgs } from '@hypernym/args'
import { error } from '#utils'
import { createConfigLoader } from './loader.ts'
import { createBuilder } from './builder.ts'
import type { Args } from '#types/args'

async function main(): Promise<void> {
  const args = createArgs<Args>({
    alias: { config: 'c' },
  })

  const config = await createConfigLoader(args)

  await createBuilder(config)
}

main().catch(error)
