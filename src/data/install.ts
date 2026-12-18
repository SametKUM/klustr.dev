import { LATEST_RELEASE_URL, RELEASES_URL, SITE } from '../lib/site'

export type Brand = 'apple' | 'archlinux' | 'ubuntu' | 'linux' | 'windows' | 'source'

// The install-copy analytics event reports which of these a copied command
// belongs to, so one channel counts the same on the home page and /install/.
export type InstallMethod =
  | 'homebrew'
  | 'macos-tarball'
  | 'aur'
  | 'deb'
  | 'linux-tarball'
  | 'windows-zip'
  | 'source'
  | 'update-homebrew'
  | 'update-aur'
  | 'verify'

export type InstallTab = {
  id: 'mac' | 'arch' | 'deb' | 'win' | 'build'
  label: string
  brand: Exclude<Brand, 'linux'>
  method: InstallMethod
  command: CommandBlockData
}

export type CommandLine = { command: string; comment?: string; noteBefore?: string }
export type CommandBlockData = { shell: 'sh' | 'powershell'; lines: CommandLine[] }

function commands(shell: CommandBlockData['shell'], ...lines: (string | CommandLine)[]): CommandBlockData {
  return { shell, lines: lines.map((line) => typeof line === 'string' ? { command: line } : line) }
}

const SOURCE_SETUP = [
  `git clone https://github.com/${SITE.repo}.git`,
  'cd klustr',
  'mise install',
  'npm --prefix frontend ci',
]

const LATEST_TAG = `V=$(curl -fsSL https://api.github.com/repos/${SITE.repo}/releases/latest \\
    | grep -oP '"tag_name":\\s*"\\K[^"]+')`

export const INSTALL_TABS: InstallTab[] = [
  {
    id: 'mac',
    label: 'macOS',
    brand: 'apple',
    method: 'homebrew',
    command: commands('sh', 'brew tap sametkum/klustr', 'brew install klustr'),
  },
  {
    id: 'arch',
    label: 'Arch',
    brand: 'archlinux',
    method: 'aur',
    command: commands('sh', { command: 'paru -S klustr-bin', comment: '# or: yay -S klustr-bin' }),
  },
  {
    id: 'deb',
    label: 'Debian / Ubuntu',
    brand: 'ubuntu',
    method: 'deb',
    command: commands('sh',
      LATEST_TAG,
      `curl -LO https://github.com/${SITE.repo}/releases/download/$V/klustr_\${V#v}_amd64.deb`,
      'sudo apt install ./klustr_${V#v}_amd64.deb',
    ),
  },
  {
    id: 'win',
    label: 'Windows',
    brand: 'windows',
    method: 'windows-zip',
    command: commands('powershell',
      `$V = (Invoke-RestMethod https://api.github.com/repos/${SITE.repo}/releases/latest).tag_name`,
      `Invoke-WebRequest "https://github.com/${SITE.repo}/releases/download/$V/klustr-$V-windows-amd64.zip" -OutFile klustr.zip`,
      'Expand-Archive klustr.zip "$env:LOCALAPPDATA\\Programs\\Klustr" -Force',
      '& "$env:LOCALAPPDATA\\Programs\\Klustr\\klustr.exe"',
    ),
  },
  {
    id: 'build',
    label: 'Build',
    brand: 'source',
    method: 'source',
    command: commands('sh', ...SOURCE_SETUP, 'wails3 dev'),
  },
]

const BUILD_RELEASE = commands('sh', ...SOURCE_SETUP, 'wails3 task build')
const MAC_MANUAL = commands('sh',
  'tar -xzf klustr-*-darwin-arm64.tar.gz',
  'mv klustr.app /Applications/',
  'open /Applications/klustr.app',
)
const ARCH_HELPERS = commands('sh', 'paru -S klustr-bin', { noteBefore: '# or', command: 'yay -S klustr-bin' })
const LINUX_TARBALL = commands('sh', 'tar -xzf klustr-*-linux-amd64.tar.gz', 'install -Dm755 klustr ~/.local/bin/klustr')
const BREW_UPGRADE = commands('sh', 'brew upgrade klustr')
const AUR_UPGRADE = commands('sh', 'paru -Syu')
const VERIFY_DOWNLOAD = commands('sh',
  LATEST_TAG,
  `curl -LO https://github.com/${SITE.repo}/releases/download/$V/SHA256SUMS`,
  {
    command: 'sha256sum -c --ignore-missing SHA256SUMS',
    comment: '# macOS: shasum -a 256 -c --ignore-missing SHA256SUMS',
  },
  `gh attestation verify klustr-$V-linux-amd64.tar.gz --repo ${SITE.repo}`,
)

// The install page and its markdown version both render from the copy below,
// so a step changed here changes both. Prose fields are inline markdown.
export type InstallCommand = { command: CommandBlockData; method: InstallMethod }

export type InstallStep = { label: string } | { lead: string } | InstallCommand | { note: string }

export type InstallPlatform = {
  id: string
  title: string
  brand: Brand
  iconSize: string
  summary: string
  steps: InstallStep[]
}

const tabStep = (id: InstallTab['id']): InstallCommand => {
  const t = INSTALL_TABS.find((t) => t.id === id)!
  return { command: t.command, method: t.method }
}

export const INSTALL_PAGE = {
  title: 'Install Klustr on macOS, Linux and Windows',
  description:
    'Install Klustr on macOS with Homebrew or the notarized app bundle, on Arch from the AUR, on Debian and Ubuntu from the .deb, on any Linux from the tarball, or on Windows from the zip. Verify downloads with SHA256SUMS and build provenance.',
  lede: (version?: string) =>
    `Every release is built by CI from a tagged commit and published on GitHub Releases${version ? `; the current version is ${version}` : ''}. Pick your platform, then point Klustr at a kubeconfig context.`,
}

export const INSTALL_PLATFORMS: InstallPlatform[] = [
  {
    id: 'macos',
    title: 'macOS',
    brand: 'apple',
    iconSize: '1.2rem',
    summary: 'Apple Silicon. Signed with a Developer ID certificate and notarized by Apple.',
    steps: [
      { label: 'Homebrew' },
      tabStep('mac'),
      { note: 'After the initial tap, `brew search klustr` and `brew info klustr` find it like any other formula.' },
      { label: 'Manual' },
      { lead: `Download the darwin-arm64 tarball from the [latest release](${LATEST_RELEASE_URL}), then:` },
      { command: MAC_MANUAL, method: 'macos-tarball' },
      { note: 'Gatekeeper opens the notarized bundle directly, even offline.' },
    ],
  },
  {
    id: 'arch',
    title: 'Arch, CachyOS, Manjaro',
    brand: 'archlinux',
    iconSize: '1.2rem',
    summary: 'AUR package klustr-bin, bumped automatically on every release.',
    steps: [
      { command: ARCH_HELPERS, method: 'aur' },
      { note: 'The PKGBUILD uses the prebuilt release tarball, so the install completes in seconds.' },
    ],
  },
  {
    id: 'debian',
    title: 'Debian, Ubuntu',
    brand: 'ubuntu',
    iconSize: '1.2rem',
    summary: 'amd64 .deb attached to every release.',
    steps: [
      tabStep('deb'),
      {
        note: 'The package pulls in webkit2gtk-4.1 and gtk-3 automatically and registers a desktop entry. Run the three commands one at a time; the first one resolves the latest tag.',
      },
    ],
  },
  {
    id: 'linux',
    title: 'Linux tarball',
    brand: 'linux',
    iconSize: '1.25rem',
    summary: 'amd64, for any distribution that ships the runtime libraries.',
    steps: [
      { lead: `Download the linux-amd64 tarball from the [latest release](${LATEST_RELEASE_URL}), then:` },
      { command: LINUX_TARBALL, method: 'linux-tarball' },
    ],
  },
  {
    id: 'windows',
    title: 'Windows',
    brand: 'windows',
    iconSize: '1.2rem',
    summary: 'amd64 zip, tested on Windows 11. Not code-signed yet.',
    steps: [
      tabStep('win'),
      {
        note: 'Run the commands one at a time in PowerShell; the first one resolves the latest tag. Klustr renders through the WebView2 runtime that ships with Windows 11.',
      },
      {
        note: 'Downloaded with a browser instead, the unsigned `klustr.exe` gets a SmartScreen warning on first launch: choose More info, then Run anyway. With Smart App Control on, Windows blocks unsigned apps outright.',
      },
    ],
  },
  {
    id: 'source',
    title: 'Build from source',
    brand: 'source',
    iconSize: '1.1rem',
    summary: 'mise pins Go, Node and the Wails v3 CLI.',
    steps: [
      {
        lead: 'Install Git and [mise](https://mise.jdx.dev/) first. On Linux, install the GTK3 and WebKit2GTK 4.1 development headers before running mise (`libgtk-3-dev libwebkit2gtk-4.1-dev` on Debian and Ubuntu).',
      },
      { command: BUILD_RELEASE, method: 'source' },
      {
        note: 'The release build for your host platform is written to `build/bin/`. For development with Vite hot reload, run `wails3 dev` after the same setup instead.',
      },
    ],
  },
]

export const INSTALL_UPDATE = {
  id: 'update',
  title: 'Updating',
  intro: 'Klustr checks GitHub Releases for a newer version and tells you when one exists; it never replaces itself.',
  channels: [
    { label: 'Homebrew', command: BREW_UPGRADE, method: 'update-homebrew' },
    { label: 'AUR', command: AUR_UPGRADE, method: 'update-aur' },
  ],
  note: 'The .deb, the tarballs and the Windows zip are replaced by downloading the new release.',
} satisfies { channels: (InstallCommand & { label: string })[] } & Record<string, unknown>

export const INSTALL_VERIFY = {
  id: 'verify',
  title: 'Verify a download',
  intro:
    "Every release ships a SHA256SUMS file, and each asset carries build provenance that ties it to the commit and workflow run that produced it. Swap the asset name for the one you downloaded. On Windows, `Get-FileHash` prints the SHA-256 to compare with the zip's line in SHA256SUMS.",
  command: VERIFY_DOWNLOAD,
  method: 'verify',
} satisfies InstallCommand & Record<string, unknown>

export const INSTALL_REQUIREMENTS = {
  id: 'requirements',
  title: 'Requirements',
  items: [
    'A kubeconfig. Klustr reads `~/.kube/config` and honors `KUBECONFIG`; if kubectl works, Klustr works.',
    'macOS on Apple Silicon.',
    'Linux amd64 with `webkit2gtk-4.1` and `gtk-3`. Ubuntu 24.04+, Fedora 39+ and Arch ship them; Ubuntu 22.04 needs `libwebkit2gtk-4.1-0 libgtk-3-0` first.',
    'Windows 11 on amd64, which ships the WebView2 runtime.',
    'Nothing in the cluster. Klustr installs no agent, operator or CRD.',
  ],
  note: `All assets, including older versions, are on [GitHub Releases](${RELEASES_URL}).`,
}
