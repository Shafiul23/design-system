import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const { name, version } = JSON.parse(readFileSync('package.json'))
const file = name.slice(1).replace('/', '-') + '-' + version + '.tgz'
const expected = ['LICENSE', 'README.md', 'package.json', 'src/styles.css', 'src/tokens.css',
  ...['index', 'Controls', 'Dropdown'].flatMap(id => ['js', 'd.ts'].map(ext => 'dist/' + id + '.' + ext))]
const files = execFileSync('tar', ['tzf', file], { encoding: 'utf8' }).trim().split('\n')
assert.deepEqual(files.sort(), expected.map(path => 'package/' + path).sort())
const cwd = mkdtempSync(join(process.cwd(), '.atoms-'))
try {
  execFileSync('tar', ['xzf', file, '-C', cwd])
  execFileSync(process.execPath, ['--input-type=module', '-e', `
    import { Button, Card } from '${name}'
    import { createElement } from 'react'
    import { renderToStaticMarkup } from 'react-dom/server'
    import assert from 'node:assert/strict'
    assert.match(renderToStaticMarkup(createElement(Card, null, createElement(Button, null, 'Save'))), /<button[^>]*>Save/)
    for (const css of ['styles', 'tokens']) import.meta.resolve('${name}/' + css + '.css')
  `], { cwd: join(cwd, 'package'), stdio: 'inherit' })
} finally {
  rmSync(cwd, { recursive: true, force: true })
}
