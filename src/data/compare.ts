import { ISSUES_URL } from '../lib/site'

export type ToolId = 'klustr' | 'lens' | 'k9s' | 'headlamp'

export type Tool = {
  id: ToolId
  name: string
  url: string
  summary: string
}

export type Tone = 'yes' | 'no' | 'mid'

export type Cell = {
  text: string
  tone?: Tone
  sub?: string
}

export type RowGroup = 'project' | 'access' | 'clusters' | 'platform' | 'operations'

export type Row = {
  group: RowGroup
  label: string
  cells: Record<ToolId, Cell>
}

// Rendered in this order, each as its own table section.
export const ROW_GROUPS: { id: RowGroup; label: string }[] = [
  { id: 'project', label: 'The project' },
  { id: 'access', label: 'What it needs from your cluster' },
  { id: 'clusters', label: 'Working across clusters' },
  { id: 'platform', label: 'Platform tooling' },
  { id: 'operations', label: 'Day-to-day operations' },
]

export const REVIEWED_ON = '2026-10-16'

export const HOME_COMPARE_ROWS = [
  'License and price',
  'Installed in the cluster',
  'Account or sign-in',
  'Several clusters at once',
  'RBAC',
  'Helm',
  'Argo CD and Flux',
  'Gateway API',
]

export const COMPARE_INDEX = {
  title: 'Klustr compared with other Kubernetes UIs',
  description:
    'Klustr compared with Lens, k9s and Headlamp on license, sign-in, multi-cluster, RBAC, Helm, Argo CD, Flux, Tekton, Gateway API, Kyverno, logs and terminals.',
  lede: 'Lens, k9s and Headlamp are all good tools with different shapes. This page puts them next to Klustr on the questions people ask before switching, and links to a page for each.',
  pagesLede: 'Each page goes row by row and says where that tool is the better pick.',
  method: [
    `Every cell about another tool comes from that tool’s public documentation, README or release notes, and the table was last reviewed on ${REVIEWED_ON}. Cells are worded as capabilities, not judgements, and where a feature exists only through plugins or extensions the cell says so. There are no memory or speed numbers here because none have been measured side by side.`,
    `If a row is wrong or out of date, [open an issue](${ISSUES_URL}) with a link to the source and it will be corrected.`,
  ],
}

// Section headings shared by the comparison pages and their markdown versions.
export const COMPARE_HEADINGS = {
  glance: 'At a glance',
  pages: 'Head-to-head pages',
  method: 'How this table is kept honest',
  different: 'Where Klustr is different',
  stronger: (tool: string) => `Where ${tool} is stronger`,
  which: 'Which one to pick',
}

export const TOOLS: Record<ToolId, Tool> = {
  klustr: {
    id: 'klustr',
    name: 'Klustr',
    url: 'https://klustr.dev/',
    summary:
      'Free, Apache-2.0 licensed desktop client for macOS, Linux and Windows. Reads your kubeconfig, installs nothing in the cluster, and treats Helm, Argo CD, Flux, Gateway API and cert-manager as first-class.',
  },
  lens: {
    id: 'lens',
    name: 'Lens',
    url: 'https://k8slens.dev/',
    summary:
      'The best-known Kubernetes IDE. Electron, cross-platform, with an extension marketplace, team features and paid plans. Activation needs a Lens ID.',
  },
  k9s: {
    id: 'k9s',
    name: 'k9s',
    url: 'https://k9scli.io/',
    summary:
      'Keyboard-driven terminal UI in Go. One context at a time, fast to navigate, extensible through plugins and hotkeys. Apache-2.0.',
  },
  headlamp: {
    id: 'headlamp',
    name: 'Headlamp',
    url: 'https://headlamp.dev/',
    summary:
      'Kubernetes SIG UI project with a plugin system. Runs as an Electron desktop app or is deployed into the cluster as a web UI. Apache-2.0.',
  },
}

export const ROWS: Row[] = [
  {
    group: 'project',
    label: 'License and price',
    cells: {
      klustr: { text: 'Apache-2.0, free', tone: 'yes' },
      lens: { text: 'Proprietary', tone: 'mid', sub: 'Free Personal plan with eligibility limits, paid plans beyond' },
      k9s: { text: 'Apache-2.0, free', tone: 'yes' },
      headlamp: { text: 'Apache-2.0, free', tone: 'yes' },
    },
  },
  {
    group: 'project',
    label: 'Runtime',
    cells: {
      klustr: { text: 'Go + OS webview', sub: 'Wails, no bundled browser' },
      lens: { text: 'Electron', sub: 'Bundled Chromium and Node.js' },
      k9s: { text: 'Go terminal UI' },
      headlamp: { text: 'Electron or in-cluster web', sub: 'Go backend, React frontend' },
    },
  },
  {
    group: 'project',
    label: 'Platforms',
    cells: {
      klustr: { text: 'macOS, Linux, Windows', sub: 'Windows build not code-signed' },
      lens: { text: 'macOS, Windows, Linux' },
      k9s: { text: 'macOS, Linux, Windows' },
      headlamp: { text: 'macOS, Windows, Linux, browser' },
    },
  },
  {
    group: 'access',
    label: 'Installed in the cluster',
    cells: {
      klustr: { text: 'Nothing', tone: 'yes', sub: 'Optional one-click metrics-server, removable from Klustr' },
      lens: { text: 'Nothing required', tone: 'yes', sub: 'Optional metrics stack' },
      k9s: { text: 'Nothing', tone: 'yes' },
      headlamp: { text: 'Optional', tone: 'mid', sub: 'Desktop app runs locally; web mode is deployed in-cluster' },
    },
  },
  {
    group: 'access',
    label: 'Account or sign-in',
    cells: {
      klustr: { text: 'None', tone: 'yes', sub: 'Your kubeconfig is the only credential' },
      lens: { text: 'Lens ID required', tone: 'no', sub: 'Needed to activate the desktop app' },
      k9s: { text: 'None', tone: 'yes' },
      headlamp: { text: 'None on desktop', tone: 'yes', sub: 'Token or OIDC when deployed in-cluster' },
    },
  },
  {
    group: 'clusters',
    label: 'Several clusters at once',
    cells: {
      klustr: { text: 'Aggregated table', tone: 'yes', sub: 'Two or more contexts in one list, named groups, color tags' },
      lens: { text: 'One cluster per view', tone: 'mid', sub: 'Catalog and hotbar to switch' },
      k9s: { text: 'One context at a time', tone: 'no', sub: 'Switch with :ctx' },
      headlamp: { text: 'Multi-cluster view', tone: 'yes', sub: 'Select clusters and compare side by side' },
    },
  },
  {
    group: 'clusters',
    label: 'RBAC',
    cells: {
      klustr: { text: 'Access Review matrix', tone: 'yes', sub: 'Subject to effective permissions with the binding chain' },
      lens: { text: 'Roles and bindings', tone: 'mid' },
      k9s: { text: 'RBAC and policy views', tone: 'yes', sub: 'Reverse lookup for a user, group or ServiceAccount' },
      headlamp: { text: 'Roles and bindings', tone: 'mid' },
    },
  },
  {
    group: 'platform',
    label: 'Helm',
    cells: {
      klustr: { text: 'Built in', tone: 'yes', sub: 'Install, upgrade, rollback, uninstall with a dry-run diff; repo search' },
      lens: { text: 'Built in', tone: 'yes', sub: 'Charts and releases, upgrade and rollback' },
      k9s: { text: 'Release view', tone: 'mid', sub: 'Values, history and rollback; no install or upgrade' },
      headlamp: { text: 'Via plugin', tone: 'mid', sub: 'App Catalog plugin, bundled with the desktop app' },
    },
  },
  {
    group: 'platform',
    label: 'Argo CD and Flux',
    cells: {
      klustr: { text: 'Built in, through the API', tone: 'yes', sub: 'Sync, refresh, reconcile, suspend; no CLIs' },
      lens: { text: 'Built in, paid plans', tone: 'mid', sub: 'Not in the free Personal plan' },
      k9s: { text: 'Community plugins', tone: 'mid', sub: 'Sync, refresh, reconcile, suspend; Flux needs the flux CLI' },
      headlamp: { text: 'Via plugins', tone: 'mid', sub: 'Official Flux plugin and Argo CD plugin (alpha)' },
    },
  },
  {
    group: 'platform',
    label: 'Tekton',
    cells: {
      klustr: { text: 'Typed views', tone: 'yes', sub: 'PipelineRun task table and graph, step logs, start, cancel and rerun, Triggers; no tkn' },
      lens: { text: 'Generic CRDs', tone: 'mid' },
      k9s: { text: 'Generic CRDs', tone: 'mid' },
      headlamp: { text: 'Generic CRDs', tone: 'mid' },
    },
  },
  {
    group: 'platform',
    label: 'Gateway API',
    cells: {
      klustr: { text: 'Typed views', tone: 'yes', sub: 'Listeners, rule matrix, RouteParentStatus' },
      lens: { text: 'Built in', tone: 'yes', sub: 'Including TCP, UDP and TLS routes and ListenerSets' },
      k9s: { text: 'Generic CRDs', tone: 'mid' },
      headlamp: { text: 'Built in', tone: 'yes', sub: 'Including TCPRoute and UDPRoute' },
    },
  },
  {
    group: 'platform',
    label: 'Istio',
    cells: {
      klustr: { text: 'Typed views', tone: 'yes', sub: 'Eight networking and security kinds, hosts linked to Services and subsets to pods' },
      lens: { text: 'Generic CRDs', tone: 'mid', sub: 'A community extension draws them in a traffic graph' },
      k9s: { text: 'Generic CRDs', tone: 'mid' },
      headlamp: { text: 'Via plugin', tone: 'mid', sub: 'Community Istio plugins' },
    },
  },
  {
    group: 'platform',
    label: 'Cilium',
    cells: {
      klustr: { text: 'Typed views', tone: 'yes', sub: 'Policies as rule tables, endpoints, IP pools, BGP' },
      lens: { text: 'Generic CRDs', tone: 'mid' },
      k9s: { text: 'Generic CRDs', tone: 'mid' },
      headlamp: { text: 'Generic CRDs', tone: 'mid' },
    },
  },
  {
    group: 'platform',
    label: 'cert-manager',
    cells: {
      klustr: { text: 'Typed views', tone: 'yes', sub: 'Issuance chain and one-click renew' },
      lens: { text: 'Generic CRDs', tone: 'mid' },
      k9s: { text: 'Community plugin', tone: 'mid', sub: 'Status and renew through cmctl' },
      headlamp: { text: 'Via plugin', tone: 'mid', sub: 'Official cert-manager plugin' },
    },
  },
  {
    group: 'platform',
    label: 'Kyverno',
    cells: {
      klustr: { text: 'Typed views', tone: 'yes', sub: 'Policies, every CEL policy kind, exceptions, policy reports and each policy’s violations' },
      lens: { text: 'Via extension', tone: 'mid', sub: 'Community extension; installing extensions needs a paid plan' },
      k9s: { text: 'Generic CRDs', tone: 'mid' },
      headlamp: { text: 'Via plugin', tone: 'mid', sub: 'Official plugin with policy reports' },
    },
  },
  {
    group: 'platform',
    label: 'Karpenter',
    cells: {
      klustr: { text: 'Typed views', tone: 'yes', sub: 'NodePools against their limits, NodeClaims, EC2NodeClasses, disruption blockers per node' },
      lens: { text: 'Generic CRDs', tone: 'mid' },
      k9s: { text: 'Community plugin', tone: 'mid', sub: 'Jumps between NodePools, NodeClaims and Nodes' },
      headlamp: { text: 'Via plugin', tone: 'mid', sub: 'Official plugin, marked alpha' },
    },
  },
  {
    group: 'platform',
    label: 'KEDA',
    cells: {
      klustr: { text: 'Typed views', tone: 'yes', sub: 'ScaledObjects, ScaledJobs and authentications, pause and resume, triggers on the HPA' },
      lens: { text: 'Generic CRDs', tone: 'mid' },
      k9s: { text: 'Community plugin', tone: 'mid', sub: 'Pause and resume ScaledObjects' },
      headlamp: { text: 'Via plugin', tone: 'mid', sub: 'Official KEDA plugin' },
    },
  },
  {
    group: 'operations',
    label: 'Logs',
    cells: {
      klustr: { text: 'Multi-pod stream', tone: 'yes', sub: 'Per-pod colors, follow, regex, save' },
      lens: { text: 'Per container', tone: 'mid' },
      k9s: { text: 'Per pod or workload', tone: 'yes', sub: 'Aggregated for a deployment, filters' },
      headlamp: { text: 'Per container', tone: 'mid' },
    },
  },
  {
    group: 'operations',
    label: 'Shell access',
    cells: {
      klustr: { text: 'Exec, debug container, node shell', tone: 'yes' },
      lens: { text: 'Pod and node shell', tone: 'yes' },
      k9s: { text: 'Pod and node shell', tone: 'yes', sub: 'Node shell behind a feature gate' },
      headlamp: { text: 'Pod terminal', tone: 'yes' },
    },
  },
  {
    group: 'operations',
    label: 'Local terminal',
    cells: {
      klustr: { text: 'Drawer per context', tone: 'yes', sub: 'KUBECONFIG preset to the active context' },
      lens: { text: 'Built in', tone: 'yes' },
      k9s: { text: 'Is the terminal', tone: 'yes' },
      headlamp: { text: 'None', tone: 'no' },
    },
  },
]

export type ComparePage = {
  slug: string
  tool: ToolId
  title: string
  heading: string
  description: string
  intro: string[]
  different: string[]
  stronger: string[]
  verdict: string
}

export const COMPARE_PAGES: ComparePage[] = [
  {
    slug: 'lens',
    tool: 'lens',
    title: 'Klustr vs Lens: open-source Lens and OpenLens alternative',
    heading: 'Klustr vs Lens',
    description:
      'Klustr compared with Lens Desktop, for OpenLens and Freelens users too: license and sign-in, Electron vs native webview, multi-cluster, Helm, Argo CD, Flux, Gateway API and RBAC.',
    intro: [
      'Lens is the best-known Kubernetes desktop IDE: a mature, cross-platform Electron app with an extension marketplace, team features and paid plans. Klustr is a smaller, Apache-2.0 licensed desktop client for macOS, Linux and Windows that trades the marketplace and the team layer for a direct workflow with no account: your kubeconfig, the Kubernetes API, and typed views for the platform tooling most clusters already run.',
      'If you arrived here looking for an OpenLens alternative or a Freelens alternative: OpenLens was the community build of Lens’s open-source core and has not been maintained for over two years, and Freelens is the community fork started in 2024 that carries it on. Both keep Lens’s Electron architecture and one-cluster-per-view model, so most rows below apply to them as well. Freelens, like Klustr, needs no account.',
      `Facts about Lens come from its public documentation and were reviewed on ${REVIEWED_ON}. If something is out of date, [open an issue](https://github.com/SametKUM/klustr/issues) and it will be corrected.`,
    ],
    different: [
      '**No sign-in.** Lens Desktop needs a Lens ID to activate, and the free Personal plan is limited to education and to companies under a revenue threshold. Klustr has no account, no activation and no plan tiers. It is Apache-2.0 licensed and free for any use.',
      '**Nothing installed in the cluster.** Both tools read your kubeconfig. Klustr never asks to deploy anything either; the single opt-in exception is a one-click metrics-server install that Klustr can also remove.',
      '**Several clusters in one table.** Lens shows one cluster per view. Klustr drives two or more contexts as one virtual cluster with a Context column, named groups and color tags, so a fleet or a prod-versus-staging comparison is one screen.',
      '**Platform tooling without a plan, CLIs or extensions.** Argo CD, Flux, Tekton, cert-manager, Istio, Cilium, Kyverno, Karpenter and KEDA get typed views out of the box, driven through the Kubernetes API. Lens builds in Gateway API for everyone and Argo CD and Flux on its paid plans; the others are generic custom resources there or come from community extensions, which also need a paid plan to install.',
      '**Access Review.** Klustr answers “what can this ServiceAccount do in this namespace?” with a live permission matrix and the binding and role chain behind every entry. Lens lists roles and bindings.',
      '**Native webview instead of Electron.** Klustr is a Go binary that renders through the operating system’s webview via Wails, so there is no bundled Chromium. The macOS archive is about 22 MB.',
    ],
    stronger: [
      '**Windows installer.** Lens ships Windows installers. Klustr ships a portable zip that is not code-signed yet.',
      '**Extensions.** Lens has an extension API and a marketplace; installing extensions needs a paid plan. Klustr has no plugin system; its integrations are built in.',
      '**Argo CD breadth.** On its paid plans Lens covers ApplicationSets, Projects, Repositories and Clusters next to Applications, and adds a Flux health dashboard. Klustr’s Argo CD view is Applications; the other Argo CD kinds stay in the generic CRD browser.',
      '**Team and cloud features.** Lens offers shared catalogs, cloud-connected clusters and enterprise SSO. Klustr is a single-user desktop client.',
      '**Metrics dashboards.** Lens can install and read a Prometheus stack. Klustr reads metrics-server for CPU and memory and does not chart Prometheus.',
    ],
    verdict:
      'Pick Lens if you need a Windows installer, extensions or team features. Pick Klustr if you want a free, open-source client with no account that covers Helm, GitOps, Tekton and Gateway API without a paid plan and can show several clusters at once.',
  },
  {
    slug: 'k9s',
    tool: 'k9s',
    title: 'Klustr vs k9s: a desktop companion to the terminal UI',
    heading: 'Klustr vs k9s',
    description:
      'Where a desktop client adds to k9s and where the terminal UI stays ahead: several clusters at once, typed GitOps and Gateway API views, diffs, RBAC review and keyboard speed.',
    intro: [
      'k9s is the terminal UI many operators live in: fast, keyboard-driven, free under Apache-2.0 and extensible through plugins and hotkeys. Klustr is not trying to replace it. It is a desktop client for the parts of cluster work that benefit from a second dimension: many clusters at once, status tables you can scan, diffs, and drill-downs across resource kinds.',
      `Facts about k9s come from its README and documentation and were reviewed on ${REVIEWED_ON}. Corrections are welcome as [an issue](https://github.com/SametKUM/klustr/issues).`,
    ],
    different: [
      '**Several contexts in one table.** k9s works in one context and switches with `:ctx`. Klustr aggregates two or more contexts into one list with a Context column, saved groups and a color stripe that tells you which environment you are touching.',
      '**Typed views for platform tooling.** Argo CD Applications, Flux reconcilers, Tekton runs, Gateway API routes and cert-manager chains render as tables with status pills and actions. In k9s they are generic custom resources, with community plugins adding actions for some of them.',
      '**Diffs before changes.** Helm upgrades show a dry-run diff, YAML edits show a server-side dry-run diff, and rollout history shows a side-by-side template diff before you roll back.',
      '**Access Review.** k9s can reverse-look-up what a subject may do. Klustr renders the answer as a resource-by-verb matrix with the binding and role behind every cell, live across every active context.',
      '**k9s stays one keystroke away.** The built-in terminal drawer opens a local shell with KUBECONFIG already set to the active context, so `k9s`, `kubectl` and `stern` run against the right cluster without any setup.',
    ],
    stronger: [
      '**Keyboard speed.** For an operator who knows the shortcuts, nothing beats k9s for moving through a single cluster.',
      '**Works over SSH.** k9s runs anywhere a terminal does, including a bastion host. Klustr is a desktop app.',
      '**Plugins and hotkeys.** k9s is scriptable: custom commands, plugins and skins with a small config file.',
      '**Footprint.** k9s is a single small binary.',
    ],
    verdict:
      'Keep k9s for fast single-cluster navigation and remote sessions. Add Klustr when you need several clusters in one view, typed GitOps and Gateway API status, or a diff before you change something.',
  },
  {
    slug: 'headlamp',
    tool: 'headlamp',
    title: 'Klustr vs Headlamp: desktop client or in-cluster dashboard',
    heading: 'Klustr vs Headlamp',
    description:
      'Two open-source Kubernetes UIs compared: Headlamp’s plugin system and in-cluster mode against Klustr’s pure-client design, built-in Helm and GitOps, cert-manager views and RBAC review.',
    intro: [
      'Headlamp is a Kubernetes SIG UI project with a plugin system, an in-cluster deployment mode and desktop builds. It is a natural comparison: both tools are open source, both read your kubeconfig, both support several clusters and both render Gateway API resources.',
      `Facts about Headlamp come from its documentation and release notes and were reviewed on ${REVIEWED_ON}. Corrections are welcome as [an issue](https://github.com/SametKUM/klustr/issues).`,
    ],
    different: [
      '**Never runs in the cluster.** Headlamp can be deployed as an in-cluster web UI or run as a desktop app. Klustr only runs on your machine and installs nothing in the cluster; there is no deployment to expose, upgrade or secure.',
      '**Helm, Argo CD and Flux without plugins.** Headlamp covers them through official plugins, the Argo CD one still in alpha. Klustr ships Helm v3 with a dry-run diff, Argo CD sync and refresh, and Flux reconcile and suspend, with no plugins or CLIs.',
      '**Tekton, Cilium and the other platform tools built in.** Headlamp has no Tekton or Cilium plugin, and covers cert-manager, Kyverno, Karpenter and KEDA through official plugins and Istio through community ones. Klustr ships typed views for all of them, including a PipelineRun task table with step logs, the full certificate issuance chain with one-click renew, and Cilium policies as rule tables.',
      '**Access Review.** Headlamp lists roles and bindings. Klustr computes a subject’s effective permissions as a matrix with the binding chain behind every entry.',
      '**Aggregated rows, not side-by-side panes.** Both tools support several clusters. Headlamp compares clusters side by side; Klustr merges them into one table with a Context column so a fleet reads as one cluster.',
      '**Operations from the desktop.** A local terminal drawer bound to the active context, a root node shell, cordon and PDB-aware drain, and ephemeral debug containers for shell-less images.',
    ],
    stronger: [
      '**In-cluster mode for a team.** Deploy Headlamp once with OIDC and every teammate gets a browser UI without installing anything locally.',
      '**Plugin ecosystem and resource map.** Headlamp has a documented plugin API and a resource relationship map.',
      '**CNCF governance.** Headlamp is a Kubernetes SIG UI project with community governance, and the UI the archived Kubernetes Dashboard points its users to. Klustr is a single-maintainer open-source project.',
    ],
    verdict:
      'Pick Headlamp for a shared, in-cluster web UI or if you want to write plugins. Pick Klustr for a desktop client that installs nothing, treats Helm, GitOps and cert-manager as first-class and can show several clusters as one.',
  },
]

export function comparePage(slug: string): ComparePage {
  const page = COMPARE_PAGES.find((p) => p.slug === slug)
  if (!page) throw new Error(`unknown compare page "${slug}"`)
  return page
}
