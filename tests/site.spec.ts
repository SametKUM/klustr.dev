import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.route('https://**', (route) => route.abort())
})

for (const [width, height, scale] of [[390, 844, 3], [1440, 900, 2]]) {
  test(`only the first screenshot loads before interaction at ${width}px`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({
      viewport: { width, height }, deviceScaleFactor: scale, isMobile: width < 768,
    })
    await page.route('https://**', (route) => route.abort())
    const media: string[] = []
    page.on('request', (request) => {
      if (['image', 'media'].includes(request.resourceType())) media.push(new URL(request.url()).pathname)
    })
    await page.goto(baseURL!, { waitUntil: 'networkidle' })
    expect(media.filter((url) => url.startsWith('/_astro/'))).toEqual([expect.stringContaining('01-pods-aggregated')])
    expect(media.filter((url) => /clips|hero|appicon/.test(url))).toEqual([])
    await expect(page.locator('[data-slide] img')).toHaveCount(1)
    await expect(page.locator('video[poster]')).toHaveCount(0)
    await page.close()
  })
}

test('keyboard navigation stays in the focused component and lightbox restores focus', async ({ page }) => {
  await page.goto('/')
  const counter = page.locator('[data-bar-count]')
  await page.locator('[data-tab="arch"]').click()
  await page.locator('[data-tab="arch"]').press('ArrowRight')
  await expect(page.locator('[data-tab="deb"]')).toBeFocused()
  await expect(page.locator('[data-panel="deb"]')).toBeVisible()
  await expect(counter).toHaveText(/^01 \/ /)
  await page.locator('[data-wf-tab]').first().press('ArrowRight')
  await expect(page.locator('[data-wf-tab="debugging"]')).toBeFocused()
  await expect(counter).toHaveText(/^01 \/ /)
  const zoom = page.locator('[data-zoom]')
  await zoom.press('ArrowRight')
  await expect(counter).toHaveText(/^02 \/ /)
  await expect.poll(() => page.locator('.slide.is-active img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
  await zoom.press('Enter')
  const dialog = page.locator('#lightbox')
  await expect(dialog).toBeVisible()
  await expect(dialog.locator('[data-lb-close]')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(dialog.locator('[data-lb-prev]')).toBeFocused()
  await page.keyboard.press('ArrowLeft')
  await expect(counter).toHaveText(/^01 \/ /)
  await expect(dialog.locator('img')).toHaveAttribute('src', /01-pods-aggregated/)
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(zoom).toBeFocused()
})

test('only visible workflows get posters and reduced motion waits for a user gesture', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const first = page.locator('[data-wf-clip]').first()
  await first.scrollIntoViewIfNeeded()
  await expect(first).toHaveAttribute('poster', '/clips/multi-context.webp')
  await expect(first).toHaveJSProperty('paused', true)
  await expect(first).toHaveJSProperty('controls', true)
  await expect(page.locator('[data-wf-clip][poster]')).toHaveCount(1)
  await page.locator('[data-wf-tab="helm"]').click()
  const helm = page.locator('[data-wf-panel="helm"] video')
  await helm.scrollIntoViewIfNeeded()
  await expect(helm).toHaveAttribute('poster', '/clips/helm.webp')
  await expect(page.locator('[data-wf-clip][poster]')).toHaveCount(2)
  await page.locator('[data-demo-clip="access-review"]').click()
  await expect(page.locator('#demo video')).toHaveAttribute('poster', '/clips/access-review.webp')
  await page.keyboard.press('Escape')
  await page.locator('[data-analytics-placement="hero"] [data-demo-open]').click()
  await expect(page.locator('#demo video')).toHaveAttribute('poster', /hero-poster/)
})

test('copy buttons preserve multiline commands and omit comments and prompts', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/install/')
  const copy = async (selector: string, index: number) => {
    const button = page.locator(selector + ' .cmd-copy').nth(index)
    await button.click()
    await expect(button).toHaveClass(/copied/)
    return page.evaluate(() => navigator.clipboard.readText())
  }
  await expect(page.locator('#debian .cmd-copy')).toHaveCount(3)
  expect(await copy('#debian', 0)).toMatch(/^V=\$\(curl .*latest \\\n    \| grep .*\)$/)
  expect(await copy('#debian', 2)).toBe('sudo apt install ./klustr_${V#v}_amd64.deb')
  expect(await copy('#windows', 3)).toBe('& "$env:LOCALAPPDATA\\Programs\\Klustr\\klustr.exe"')
  expect(await copy('#verify', 2)).toBe('sha256sum -c --ignore-missing SHA256SUMS')
})

test('delayed analytics leaves the UI interactive and flushes early events once', async ({ page }) => {
  const gate = Promise.withResolvers<void>()
  await page.route('https://insights.klustr.dev/i.js', async (route) => {
    await gate.promise
    await route.fulfill({
      contentType: 'application/javascript',
      body: 'window.events = []; window.umami = { track: (name, data) => window.events.push({ name, data }) }',
    })
  })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const html = page.locator('html')
  const toggle = page.locator('[data-theme-toggle]')
  await toggle.click()
  await expect(html).toHaveAttribute('data-theme', 'dark')
  await page.locator('[data-tab="arch"]').click()
  await expect(page.locator('[data-panel="arch"]')).toBeVisible()
  gate.resolve()
  await page.waitForLoadState()
  expect(await page.evaluate(() => Reflect.get(window, 'events'))).toEqual([
    { name: 'install-tab', data: { tab: 'arch', detected: expect.any(String) } },
  ])
  await page.reload()
  await expect(html).toHaveAttribute('data-theme', 'dark')
  await toggle.click()
  await expect(html).not.toHaveAttribute('data-theme')
})

test('GitHub labels request only needed data and reuse session values', async ({ page }) => {
  const paths: string[] = []
  await page.route('https://api.github.com/**', (route) => {
    paths.push(new URL(route.request().url()).pathname)
    return route.fulfill({ json: { tag_name: 'v1.2.3', stargazers_count: 1234 } })
  })
  await page.goto('/docs/helm/')
  await expect(page.locator('[data-stars]')).toHaveText('1.2k')
  expect(paths).toEqual(['/repos/SametKUM/klustr'])
  await page.goto('/')
  await expect(page.locator('[data-version]')).toHaveText('v1.2.3')
  await page.reload({ waitUntil: 'networkidle' })
  await expect(page.locator('[data-version]')).toHaveText('v1.2.3')
  expect(paths).toEqual(['/repos/SametKUM/klustr', '/repos/SametKUM/klustr/releases/latest'])
})
