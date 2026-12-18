import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import test from 'node:test'
import { parse } from 'parse5'
import { SITE } from '../src/lib/site.ts'

function* elements(node) {
  if (node.tagName) yield node
  if (node.content) yield* elements(node.content)
  for (const child of node.childNodes ?? []) yield* elements(child)
}

test('built pages have unique IDs and working local links, anchors and media', async () => {
  const files = new Set(await readdir('dist', { recursive: true }))
  assert.ok(files.has('index.html'))
  const ids = new Map()
  const links = []
  for (const file of files) {
    if (!file.endsWith('.html')) continue
    const page = parse(await readFile(`dist/${file}`, 'utf8'))
    const seen = new Set()
    ids.set(file, seen)
    for (const node of elements(page)) {
      for (const { name, value } of node.attrs) {
        if (name === 'id') {
          assert.ok(!seen.has(value), `${file} duplicates #${value}`)
          seen.add(value)
        }
        if (['href', 'src', 'poster', 'data-poster', 'data-full', 'data-demo-poster', 'data-demo-default-poster', 'data-demo-src'].includes(name)) {
          links.push([file, value])
        }
        if (name === 'srcset') {
          for (const source of value.split(',')) links.push([file, source.trim().split(/\s+/)[0]])
        }
      }
    }
  }

  for (const [file, value] of links) {
    const url = new URL(value, new URL(file, SITE.url))
    if (url.origin !== SITE.url) continue
    const target = decodeURIComponent(url.pathname.slice(1)) + (url.pathname.endsWith('/') ? 'index.html' : '')
    assert.ok(files.has(target), `${file} links to missing ${value}`)
    if (url.hash && ids.has(target)) {
      assert.ok(ids.get(target).has(decodeURIComponent(url.hash.slice(1))), `${file} links to missing anchor ${value}`)
    }
  }
})
