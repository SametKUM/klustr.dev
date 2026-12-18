import { SITE, formatStars } from './site'

const ttl = 5 * 60_000

async function refresh(selector: string, path: string, field: 'tag_name' | 'stargazers_count') {
  const labels = document.querySelectorAll<HTMLElement>(selector)
  if (!labels.length) return
  const key = `${SITE.repo}:${field}`
  const update = (text: string) => labels.forEach((label) => (label.textContent = text))

  try {
    const cached = JSON.parse(sessionStorage.getItem(key) ?? 'null')
    if (cached?.expires > Date.now() && typeof cached.text === 'string') return update(cached.text)
  } catch {}

  try {
    const response = await fetch(`https://api.github.com/repos/${SITE.repo}${path}`, {
      signal: AbortSignal.timeout(3500),
    })
    if (!response.ok) return
    const value = (await response.json())[field]
    let text: string
    if (field === 'tag_name' && typeof value === 'string') text = value
    else if (field === 'stargazers_count' && typeof value === 'number') text = formatStars(value)
    else return
    update(text)
    sessionStorage.setItem(key, JSON.stringify({ text, expires: Date.now() + ttl }))
  } catch {
    // Keep the build-time labels when the API or browser storage is unavailable.
  }
}

export function refreshGitHubLabels() {
  void refresh('[data-version], [data-version-inline]', '/releases/latest', 'tag_name')
  void refresh('[data-stars]', '', 'stargazers_count')
}
