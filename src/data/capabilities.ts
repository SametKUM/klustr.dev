import { Blocks, Boxes, FileDiff, Layers, Puzzle, ScanSearch, Server, SquareTerminal } from '@lucide/astro'
import { clipById } from './clips'

export const CAPABILITIES = [
  {
    icon: Boxes,
    title: 'Every built-in kind',
    body: 'Workloads, networking, storage, config, admission, autoscaling and the full RBAC set, each with list, detail, YAML edit, delete and scale where it applies.',
  },
  {
    icon: ScanSearch,
    clip: clipById('access-review'),
    title: 'Access Review',
    body: 'Pick a user, group or ServiceAccount and read its effective permissions as a resource-by-verb matrix, with the binding and role behind every cell. Wildcards and cluster-admin are flagged.',
  },
  {
    icon: Puzzle,
    title: 'Custom resources',
    body: 'CRDs are discovered on connect and grouped by API group. A kind installed while you are connected appears without a restart.',
  },
  {
    icon: Blocks,
    title: 'Istio, Karpenter and KEDA',
    body: 'VirtualServices and DestinationRules, NodePools and NodeClaims, and KEDA triggers mapped back onto the HPAs they drive.',
  },
  {
    icon: FileDiff,
    clip: clipById('safe-changes'),
    title: 'YAML, scale and rollout',
    body: 'Monaco editor with a server-side dry-run diff, inline scale, restart, pause and resume, in-place pod resize, and rollout history with one-click rollback.',
  },
  {
    icon: Server,
    clip: clipById('node-drain'),
    title: 'Nodes',
    body: 'Usage and pressure per node, cordon and uncordon, PDB-aware drain with live progress, and a root shell without SSH.',
  },
  {
    icon: SquareTerminal,
    clip: clipById('port-forward'),
    title: 'Terminal drawer',
    body: 'A local shell per context with KUBECONFIG already set, so kubectl, helm and k9s hit the right cluster. Or launch your own terminal app with the context selected.',
  },
  {
    icon: Layers,
    title: 'Cluster overviews',
    body: 'Capacity donuts, workload health bars and a recent-events feed, for a single cluster or an aggregated set.',
  },
]
