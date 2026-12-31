import { createRequire } from 'node:module'
import executable from 'rollup-plugin-executable'
import { nodeResolve } from '@rollup/plugin-node-resolve'
import typescript from '@rollup/plugin-typescript'
import terser from '@rollup/plugin-terser'

const pkg = createRequire(import.meta.url)('./package.json')

export default [
  {
    input: 'src/index.ts',
    external: [],
    output: [{ file: pkg.bin, format: 'cjs', banner: '#!/usr/bin/env node' }],
    plugins: [
      typescript({ tsconfig: './tsconfig.json' }),
      nodeResolve(),
      terser(),
      executable(),
    ],
  },
]
