import { describe, expect, it, beforeEach, afterEach } from 'vitest'
import * as fs from 'node:fs'
import * as path from 'node:path'
import * as os from 'node:os'
import { configure } from '../../src/index.js'
import { createCodemods } from '@c9up/ream'

describe('tailwind > configure', () => {
  let tmpDir: string

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tailwind-test-'))
  })

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true })
  })

  it('creates tailwind.config.ts', async () => {
    const codemods = createCodemods({ cwd: tmpDir })
    await configure(codemods)
    const file = path.join(tmpDir, 'tailwind.config.ts')
    expect(fs.existsSync(file)).toBe(true)
    const content = fs.readFileSync(file, 'utf8')
    expect(content).toContain('content:')
    expect(content).toContain('theme:')
  })

  it('creates postcss.config.js', async () => {
    const codemods = createCodemods({ cwd: tmpDir })
    await configure(codemods)
    const file = path.join(tmpDir, 'postcss.config.js')
    expect(fs.existsSync(file)).toBe(true)
    const content = fs.readFileSync(file, 'utf8')
    expect(content).toContain('tailwindcss')
  })

  it('creates resources/css/app.css', async () => {
    const codemods = createCodemods({ cwd: tmpDir })
    await configure(codemods)
    const file = path.join(tmpDir, 'resources/css/app.css')
    expect(fs.existsSync(file)).toBe(true)
    const content = fs.readFileSync(file, 'utf8')
    expect(content).toContain('@tailwind base')
  })

  it('does not overwrite existing files without force', async () => {
    const file = path.join(tmpDir, 'tailwind.config.ts')
    fs.writeFileSync(file, 'original')
    const codemods = createCodemods({ cwd: tmpDir })
    await configure(codemods)
    expect(fs.readFileSync(file, 'utf8')).toBe('original')
  })

  it('overwrites with force', async () => {
    const file = path.join(tmpDir, 'tailwind.config.ts')
    fs.writeFileSync(file, 'original')
    const codemods = createCodemods({ cwd: tmpDir, force: true })
    await configure(codemods)
    expect(fs.readFileSync(file, 'utf8')).not.toBe('original')
  })
})
