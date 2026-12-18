import assert from 'node:assert/strict'
import test from 'node:test'
import { classifyLink } from '../src/lib/analytics.ts'
import { absoluteLinks, renderDocument, renderFragment, slugify } from '../src/lib/markdown.ts'

test('guide headings and cross-links match their page anchors', () => {
  const doc = renderDocument('# A guide\n\nSee [Helm](helm.md#setup).\n\n## A `pod`!\n## A pod\n## A pod-1')
  assert.equal(doc.title, 'A guide')
  assert.equal(doc.description, 'See Helm.')
  assert.deepEqual(doc.headings.map((h) => h.id), ['a-pod', 'a-pod-1', 'a-pod-1-1'])
  assert.match(doc.html, /href="\/docs\/helm\/#setup"/)
  assert.equal(slugify('Über & YAML!'), 'über-yaml')
})

test('release sections have their own namespace and unique anchors', () => {
  const html = renderFragment('### Fixes\n### Fixes', 'v123-')
  assert.match(html, /id="v123-fixes"/)
  assert.match(html, /id="v123-fixes-1"/)
})

test('agent links become absolute outside fenced code', () => {
  const code = '\n```md\n[x](test.md)\n```'
  assert.equal(absoluteLinks('[a](helm.md#setup) [b](#apply)' + code, '/docs/gitops/'),
    '[a](https://klustr.dev/docs/helm/#setup) [b](https://klustr.dev/docs/gitops/#apply)' + code)
})

test('link tracking distinguishes downloads, projects and local navigation', () => {
  const classify = (url) => classifyLink(new URL(url), 'https://klustr.dev')
  const repo = 'https://github.com/SametKUM/klustr'
  for (const path of ['latest', 'download/v1/archive.zip']) {
    assert.deepEqual(classify(`${repo}/releases/${path}`), { name: 'download' })
  }
  for (const [path, target] of [['', 'repo'], ['/issues/5', 'issues'], ['/tree/main', 'source'],
    ['/releases/tag/v1', 'releases'], ['.dev', 'site-repo']]) {
    assert.deepEqual(classify(repo + path), { name: 'outbound', target })
  }
  assert.deepEqual(classify('https://example.org/guide'), { name: 'outbound', target: 'other', host: 'example.org' })
  assert.equal(classify('https://klustr.dev/docs/'), null)
  assert.equal(classify('mailto:info@example.org'), null)
})
