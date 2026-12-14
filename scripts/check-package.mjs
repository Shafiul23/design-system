import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const { name, version } = JSON.parse(readFileSync('package.json'))
const file = name.slice(1).replace('/', '-') + '-' + version + '.tgz'
const expected = ['LICENSE', 'README.md', 'package.json', 'src/styles.css', 'src/tokens.css',
  ...['index', 'Controls', 'Dropdown', 'Feedback', 'Overlays', 'Theme'].flatMap(id => ['js', 'd.ts'].map(ext => 'dist/' + id + '.' + ext))]
const files = execFileSync('tar', ['tzf', file], { encoding: 'utf8' }).trim().split('\n')
assert.deepEqual(files.sort(), expected.map(path => 'package/' + path).sort())
const cwd = mkdtempSync(join(process.cwd(), '.atoms-'))
try {
  execFileSync('tar', ['xzf', file, '-C', cwd])
  execFileSync(process.execPath, ['--input-type=module', '-e', `
    import * as atoms from '${name}'
    import { runInNewContext } from 'node:vm'
    import { Button, Card } from '${name}'
    import { createElement } from 'react'
    import { renderToStaticMarkup } from 'react-dom/server'
    import assert from 'node:assert/strict'
    assert.match(renderToStaticMarkup(createElement(Card, null, createElement(Button, null, 'Save'))), /<button[^>]*>Save/)
    for (const id of ['ThemeSwitch','initTheme','getThemeScript','useTheme','Link','ButtonLink','CardHeader','CardBody','CardFooter','Tooltip','Popover','Toast','EmptyState','Spinner'])
      assert.equal(typeof atoms[id], 'function', id)
    assert.match(renderToStaticMarkup(createElement(atoms.ButtonLink,{href:'/docs'},'Docs')), /<a .*href="[/]docs"/)
    const script = atoms.getThemeScript({ storageKey: '</script>' })
    assert(!script.includes('</script>'))
    for (const [saved, expected] of [['dark', 'dark'], ['invalid', 'light'], [null, 'light']]) {
      const dataset = {}
      runInNewContext(script, {
        document: { documentElement: { dataset }, querySelector: () => null },
        localStorage: { getItem() { if (!saved) throw Error('unavailable'); return saved } },
        matchMedia: () => ({ matches: false })
      })
      assert.equal(dataset.theme, expected)
    }
    assert.match(renderToStaticMarkup(createElement(atoms.Select, {label:'Grouping', labelPlacement:'inline', options:[{value:'',label:'Off'}],value:'',onValueChange() {}})), /Off/)
    for (const css of ['styles', 'tokens']) import.meta.resolve('${name}/' + css + '.css')
  `], { cwd: join(cwd, 'package'), stdio: 'inherit' })
} finally {
  rmSync(cwd, { recursive: true, force: true })
}
