import { shotBySlug, type Shot } from './shots'

export type Feature = {
  id: string
  eyebrow: string
  heading: string
  body: string
  chips: { value: string; label: string }[]
  shot: Shot
  link: { href: string; label: string }
}

export const WORKFLOWS: Feature[] = [
  {
    id: 'multi-context',
    eyebrow: 'multi-context',
    heading: 'Multi-cluster: two clusters, one table.',
    body: 'Check two or more contexts on the Connections screen and every list fans out across them with a Context column. Save the selection as a named group, tag production with a color, and the top bar paints a stripe so you always know which environment you are touching. Per-context read-only mode blocks every mutation when you only mean to look.',
    chips: [
      { value: '2+', label: 'contexts in one list' },
      { value: 'Groups', label: 'one-click reconnect' },
      { value: 'Read-only', label: 'per context' },
    ],
    shot: shotBySlug('pods-aggregated'),
    link: { href: '/docs/multi-context/', label: 'Multi-context guide' },
  },
  {
    id: 'debugging',
    eyebrow: 'debugging',
    heading: 'Debugging: logs, exec, debug containers, node shell.',
    body: 'Stream logs across every pod of a workload with a color per pod, follow, regex and save. Open a shell in any container, or inject an ephemeral debug container when the image has no shell. From a node, open a root shell through a temporary nsenter pod that is removed when you close it, then cordon and drain with live progress.',
    chips: [
      { value: 'Multi-pod', label: 'one stream, one color each' },
      { value: 'kubectl debug', label: 'built in' },
      { value: 'Drain', label: 'PDB-aware, live progress' },
    ],
    shot: shotBySlug('logs-stream'),
    link: { href: '/docs/workloads-and-debugging/', label: 'Workloads and debugging guide' },
  },
  {
    id: 'helm',
    eyebrow: 'helm',
    heading: 'Helm: dry-run first, then apply.',
    body: 'Helm v3 runs inside Klustr through the upstream library, with no helm binary on your PATH. Every install and upgrade renders as a dry-run diff you confirm before anything changes. Releases are read from the Secret informer that is already open, so the list stays live without extra polling.',
    chips: [
      { value: 'Diff', label: 'before every apply' },
      { value: 'Rollback', label: 'to any revision' },
      { value: 'Repos', label: 'chart search and versions' },
    ],
    shot: shotBySlug('helm-upgrade'),
    link: { href: '/docs/helm/', label: 'Helm guide' },
  },
  {
    id: 'argocd',
    eyebrow: 'argo cd',
    heading: 'Argo CD: sync and refresh through the API.',
    body: 'Applications appear as soon as the Argo CD CRDs are detected, with Sync and Health pills, revision and repo on every row. Sync sends the same PATCH that argocd app sync does, Refresh flips the annotation, and Rollback and cascade-aware Delete are one click. The Resources tab lists every managed object and deep-links into it. No argocd-server ingress, no Argo login, no CLI.',
    chips: [
      { value: 'Sync', label: 'the argocd app sync payload' },
      { value: 'Resources', label: 'every managed object, linked' },
      { value: '0', label: 'logins or CLIs' },
    ],
    shot: shotBySlug('argo-applications'),
    link: { href: '/docs/gitops/', label: 'GitOps guide' },
  },
  {
    id: 'flux',
    eyebrow: 'flux cd',
    heading: 'Flux CD: reconcile and suspend, twelve kinds.',
    body: 'Kustomizations, HelmReleases, Git, Helm and OCI repositories, Buckets, Providers, Alerts and Receivers, each with conditions, source and applied revision up front. Image automation adds the tags an ImageRepository scanned, the image an ImagePolicy picked and the last commit an ImageUpdateAutomation pushed. Reconcile and Suspend set the standard Flux annotations, so a failed Kustomization is fixed from the same screen that shows why it failed.',
    chips: [
      { value: '12', label: 'toolkit kinds, image automation included' },
      { value: 'Reconcile', label: 'the standard annotation' },
      { value: 'Suspend', label: 'and resume' },
    ],
    shot: shotBySlug('flux-kustomization'),
    link: { href: '/docs/gitops/', label: 'GitOps guide' },
  },
  {
    id: 'tekton',
    eyebrow: 'tekton',
    heading: 'Tekton: why a pipeline failed, in one table.',
    body: 'PipelineRuns show the controller’s status, a task tally and a live duration. A run’s detail draws its tasks as a graph and joins the resolved pipeline with its TaskRuns: the task that failed, the tasks its failure skipped and why, and the finally tasks that still ran. Step logs open on the failed step. Start a Pipeline from a form of its params and workspaces, cancel or rerun without tkn, and follow EventListeners to the templates they fire.',
    chips: [
      { value: 'Task table', label: 'pipeline, TaskRuns and skips joined' },
      { value: 'Start', label: 'params and workspaces form' },
      { value: 'Triggers', label: 'EventListeners to templates' },
    ],
    shot: shotBySlug('tekton-pipelinerun'),
    link: { href: '/docs/tekton/', label: 'Tekton guide' },
  },
  {
    id: 'gateway',
    eyebrow: 'gateway api',
    heading: 'Gateway API: route status you can read.',
    body: 'Gateways, HTTP, GRPC, TLS, TCP and UDP routes, ListenerSets and BackendTLSPolicies through typed informers. A route renders as a per-rule match, backend and weight matrix with the RouteParentStatus beside it, so a parent that has not accepted a route or a RefNotPermitted backend is one click away. Vendor-neutral: Envoy Gateway, Cilium, Istio, Contour or NGINX Gateway Fabric.',
    chips: [
      { value: 'RouteParentStatus', label: 'per parent, per controller' },
      { value: '10', label: 'Gateway API kinds' },
      { value: 'Envoy', label: 'or any conformant implementation' },
    ],
    shot: shotBySlug('gateway-httproutes'),
    link: { href: '/docs/gateway-api/', label: 'Gateway API guide' },
  },
  {
    id: 'cert-manager',
    eyebrow: 'cert-manager',
    heading: 'cert-manager: the issuance chain, one tab away.',
    body: 'Certificates with ready state and expiry, Issuers and ClusterIssuers with their type collapsed into one column, and a drill-down from Certificate through CertificateRequest and Order to the Challenge, with the ACME error that explains a stuck issuance. Renew is one click, with no cmctl on your PATH.',
    chips: [
      { value: 'Chain', label: 'Certificate to Challenge' },
      { value: 'Renew', label: 'one click, no cmctl' },
      { value: 'Expiry', label: 'and renewal time' },
    ],
    shot: shotBySlug('certmanager-chain'),
    link: { href: '/docs/integrations/', label: 'Platform integrations' },
  },
  {
    id: 'kyverno',
    eyebrow: 'kyverno',
    heading: 'Kyverno: policy findings on the resource they flag.',
    body: 'ClusterPolicies, Policies, PolicyExceptions and every CEL policy kind, validating, image-validating, mutating, generating and deleting, with their rules, actions and what they match. Policy reports list a resource’s results worst first, each policy lists the resources it fails, and a Deployment or Pod with a report gets a Policy tab with the failing count on its label. Read-only, through the Kubernetes API.',
    chips: [
      { value: 'Policy tab', label: 'on the resource it flags' },
      { value: 'Violations', label: 'per policy, across reports' },
      { value: 'CEL', label: 'all five policy kinds' },
    ],
    shot: shotBySlug('kyverno-policy-tab'),
    link: { href: '/docs/kyverno/', label: 'Kyverno guide' },
  },
  {
    id: 'istio',
    eyebrow: 'istio',
    heading: 'Istio: traffic splits without the YAML.',
    body: 'VirtualServices show their hosts, gateways and every route as a match with weighted destinations, and link each host to its Service and each DestinationRule subset to the pods it selects. Gateways, ServiceEntries, Sidecars, PeerAuthentications, AuthorizationPolicies and RequestAuthentications show what they configure and the workloads they apply to. The served API version comes from the discovered CRD, so the views follow whatever Istio the cluster runs.',
    chips: [
      { value: '90 / 10', label: 'canary split, readable' },
      { value: 'Subsets', label: 'linked to their pods' },
      { value: '8', label: 'kinds, watch-backed' },
    ],
    shot: shotBySlug('istio-virtualservice'),
    link: { href: '/docs/integrations/', label: 'Platform integrations' },
  },
  {
    id: 'karpenter',
    eyebrow: 'karpenter',
    heading: 'Karpenter: node pools, claims and node classes, live.',
    body: 'NodePools with weight, node class, consolidation policy and CPU and memory against their limits. NodeClaims with node, instance type, capacity type, zone and the Launched, Registered and Initialized steps, so a claim stuck before registration stands out. On AWS, EC2NodeClasses show the subnets, security groups and AMIs their selector terms resolved to. A Disruption tab on every Karpenter node says why Karpenter is not removing it: a do-not-disrupt pod, a PDB, a budget or consolidateAfter.',
    chips: [
      { value: 'Limits', label: 'CPU and memory against used' },
      { value: 'Disruption', label: 'what holds a node, and why' },
      { value: 'EC2NodeClass', label: 'subnets, security groups, AMIs' },
    ],
    shot: shotBySlug('karpenter-nodeclaims'),
    link: { href: '/docs/integrations/', label: 'Platform integrations' },
  },
  {
    id: 'keda',
    eyebrow: 'keda',
    heading: 'KEDA: triggers instead of s0-prometheus.',
    body: 'ScaledObjects and ScaledJobs with their triggers and Ready, Active, Fallback and Paused state, and TriggerAuthentications with the objects that use them, without reading a secret value. Pause holds a ScaledObject at its current or a given replica count, and Resume clears it. On the HPA KEDA creates, each s0, s1 metric maps back to its trigger: the cron schedule, the Prometheus query and threshold, the Kafka topic and lag.',
    chips: [
      { value: 'Pause', label: 'at current or given replicas' },
      { value: 'Triggers', label: 'on the ScaledObject and its HPA' },
      { value: 'Auth', label: 'sources and users, no secrets' },
    ],
    shot: shotBySlug('keda-hpa'),
    link: { href: '/docs/integrations/', label: 'Platform integrations' },
  },
]
