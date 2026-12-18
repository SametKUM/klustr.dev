import { readFile } from 'node:fs/promises'
import { chromium, expect, test } from '@playwright/test'
import lighthouse from 'lighthouse'

test('mobile Lighthouse budget for the landing page', async ({ baseURL, channel, launchOptions }, testInfo) => {
  test.setTimeout(90_000)
  const profile = testInfo.outputPath('chrome')
  const context = await chromium.launchPersistentContext(profile, {
    ...launchOptions,
    channel,
    args: ['--remote-debugging-port=0'],
  })
  try {
    const [port] = (await readFile(testInfo.outputPath('chrome', 'DevToolsActivePort'), 'utf8')).split('\n')
    const result = await lighthouse(baseURL, {
      port: Number(port),
      onlyCategories: ['performance'],
      blockedUrlPatterns: ['https://api.github.com/*', 'https://insights.klustr.dev/*'],
    })
    if (!result || result.lhr.runtimeError) throw new Error(result?.lhr.runtimeError?.message ?? 'No Lighthouse result')
    const audits = result.lhr.audits
    const bytes = audits['total-byte-weight'].numericValue
    const cls = audits['cumulative-layout-shift'].numericValue
    console.log({ bytes, cls, lcp: audits['largest-contentful-paint'].displayValue })
    expect(bytes).toBeLessThan(250_000)
    expect(cls).toBeLessThan(0.1)
  } finally {
    await context.close()
  }
})
