import { chromium, expect, test } from '@playwright/test'
import { launch } from 'chrome-launcher'
import lighthouse from 'lighthouse'

test('mobile Lighthouse budget for the landing page', async ({ baseURL }) => {
  test.setTimeout(90_000)
  const chrome = await launch({
    chromePath: process.env.CHROME_PATH || chromium.executablePath(),
    chromeFlags: ['--headless', '--disable-dev-shm-usage'],
  })
  try {
    const result = await lighthouse(baseURL, {
      port: chrome.port,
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
    chrome.kill()
  }
})
