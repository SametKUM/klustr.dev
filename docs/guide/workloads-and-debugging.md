# Workloads & debugging

Klustr gives every workload the live operations you'd otherwise reach for `kubectl`
to do — logs, exec, port-forward, events — plus a few that are normally awkward,
like a root node shell and in-place pod resize. All of them respect a context's
[read-only mode](getting-started.md#read-only-mode).

## Logs

Open a pod (or a workload) and switch to the **Logs** tab for a streaming,
stern-style view:

- Multi-pod streaming with a distinct ANSI color per pod.
- Follow mode, log-level highlighting, and a filter with a regex toggle.
- A line-count picker sets how far back the stream starts. On a pod it offers the
  last 200, 1,000 or 10,000 lines, or the whole log. On a Deployment, StatefulSet
  or DaemonSet it offers 50, 200 or 1,000 lines per container, starting at 50:
  the limit applies to every container of every matched pod, so it stays small.
  Changing it restarts the stream.
- On a pod, **Previous** shows the log of the container's last terminated
  instance, the one `kubectl logs --previous` reads, for a container that has
  restarted.
- **Pause** holds the view while lines keep buffering, **Wrap** toggles line
  wrapping, and the overflow menu saves the filtered lines to a file or clears
  the view.

In aggregated mode the stream spans the pods across every active context.

## Exec

The **Exec** tab opens an interactive shell into any container using WebSocket,
with SPDY fallback when the opening request is rejected for a supported compatibility
reason. Pick the container if the pod has more than one.

Fallback also supports roles that allow `create` on `pods/exec` but reject the
WebSocket `get` request. A command is never retried after the connection upgrades;
if the session disconnects, start another shell explicitly.

Copy and paste follow the terminal conventions in
[Terminal → Copy and paste](terminal.md#copy-and-paste): `⌘C` / `⌘V` on macOS,
`Ctrl+Shift+C` / `Ctrl+Shift+V` or the right-click menu on Linux and Windows.

## Debug (shell-less containers)

Distroless and hardened images ship no shell, so Exec has nothing to run. Switch
the Exec tab's mode picker to **debug** and Klustr injects an ephemeral debug
container — the same thing `kubectl debug` does — then opens a shell in it. Pick
the target container, an image (`netshoot`, `busybox`, `alpine` or your own) and
press **Start debug**.

The debug container joins the target's process namespace and the pod's network
namespace, so you see the target's processes and can reach whatever it can reach
— `curl`, `dig` and `tcpdump` from netshoot all run against the target's network.

Reading the target's *filesystem* through `/proc/1/root` additionally needs the
**SYS_PTRACE** capability, which the checkbox adds. It is off by default because
that capability also exposes the target process's memory, and the PodSecurity
baseline policy rejects pods that add it.

Ephemeral containers cannot be removed once added; the debug container lingers
until the pod restarts. **Reattach** re-enters the existing one instead of
injecting another.

## Port-forwarding

Open a Pod or Service and click **Forward**, or right-click its row and choose
**Port-forward**. Use a Pod to connect to a specific instance. Use a Service
to let Klustr find a ready Pod and resolve the target port.

### Forward a Service port

1. Choose a TCP **Service port**. The dialog shows the target port and how many
   Pods are ready. The Service needs a Pod selector. If the target is a named
   port, Klustr looks it up on each Pod, so replicas can listen on different
   ports during a rollout.
2. Check **Protocol** and **Local port**. You can override the suggested
   protocol unless the Service explicitly requires HTTPS. Enter `0` to let the
   operating system assign a free local port.
3. Choose a routing mode and click **Start forwarding**. For HTTP and HTTPS,
   leave **Open in browser after starting** checked to open the local address.

For example, if Service port `80` targets `web` and you choose local port
`8080`, open `http://127.0.0.1:8080` for HTTP. The address stays the same
when you switch between replicas that expose `web` on different ports.

### Choose how to switch Pods

- **Single Pod** (default) keeps connections on one Pod. If that Pod is deleted,
  Klustr switches to the next ready one. If it is only unready, Klustr waits for
  it; use **Next Pod** to select another ready replica.
- **Round robin · Connection** selects the next ready Pod for each new TCP
  connection, including HTTPS. A browser can reuse a connection across reloads.
- **Round robin · Page load** switches Pods when you navigate or reload a page
  over plain HTTP. Same-origin redirects and page assets stay on the selected
  Pod. All browser tabs using the local port share that selection.

Open **Port-forwards** in the header to see the selected Pod and its target
port. **Show counts** lists connections or page loads and errors per Pod.
**Next Pod** closes existing connections and switches Pods without changing
the local port. You can open an HTTP or HTTPS link, stop a single forward or
choose **Disconnect all** when several are active.

Port-forwarding prefers WebSocket and falls back to SPDY for compatible
upgrade rejections, including roles that grant only `create` on `pods/portforward`.
Stopping a forward or disconnecting its context closes its connection and local port,
including connections still waiting for a server or proxy response.

### Pin a forward

A forward lasts until you stop it, disconnect its context or close Klustr. Pin
it to keep it: a pinned forward starts again on the same local port whenever its
context connects.

Check **Pin this forward** in the dialog, or click the pin button next to a
running forward under **Port-forwards**. Pinning a running Pod forward closes
its open connections once.

- A pinned Service forward keeps its routing mode.
- A pinned Pod forward follows the Pod's Deployment, Rollout, ReplicaSet or
  DaemonSet, so it moves to a new Pod after a rollout. Any other Pod, such as a
  StatefulSet replica, is awaited under its own name: a forward to `db-0` never
  ends up on `db-1`.
- The local port stays open while Pods are replaced. Klustr opens the tunnel
  when something connects to the port.

Stopping a pinned forward keeps it in the list. Start it again from there, or
click **×** once more to remove it. A stopped forward that is still pinned also
starts the next time its context connects. Unpinning a running forward leaves it
running until you stop it or disconnect the context.

If the local port is already in use, the forward shows the error and a retry
button. It does not move to another port.

Pinned forwards are saved in `port-forwards.json`, in the `klustr` folder of your
user config directory: `~/.config` on Linux, `~/Library/Application Support` on
macOS and `%AppData%` on Windows. The file holds context, namespace and resource
names, ports and the routing mode, and no credentials.

## Node shell

From a node, **Node shell** gives you a root shell on that node. It works by
launching a temporary privileged `nsenter` pod, attaching to it over exec, and
removing the pod when the session ends — no SSH, nothing pre-installed on the node.

Treat this like `kubectl debug node/...`: it is a powerful, explicitly
user-initiated action that runs with node-level privileges.

## Cordon, uncordon & drain

A node offers one-click **cordon** / **uncordon**, and a **drain** that evicts pods
through the Eviction API with live progress. The drain is PDB-aware and skips
DaemonSet and mirror pods, matching `kubectl drain` semantics.

## Events

The **Events** tab on a resource shows the core `Events` filtered to that object, so
you see exactly what the control plane has said about it. It refreshes every 15
seconds while open, and **Refresh** reloads it right away.

Event messages can be selected and copied here, in the Events view and in the
overview feeds; each message also has a copy button that shows on hover. The rest
of a resource's detail tabs is selectable the same way.

## Pod diagnosis

When a pod is unhealthy, Klustr surfaces a diagnosis card explaining *why* — for
common states like `CrashLoopBackOff` or `OOMKilled` — so you don't have to
reverse-engineer it from raw status fields.

## Editing and rolling out

- **YAML edit** — a Monaco editor with a server-side dry-run diff shown before
  apply.
- **Scale / restart / pause-resume** — replica controls, one-click rolling restart,
  inline pause/resume, and inline HPA min/max editing.
- **Secret values** — a Secret's Overview lists its keys with the values masked.
  **Reveal** reads a value from the cluster only when you click it and masks it
  again after 30 seconds. **Edit** opens a text value as plain text, and **Save**
  writes only that key, base64-encoding it for you. Binary values are edited
  through YAML.
- **In-place pod resize** — change a running container's CPU / memory requests and
  limits via the `pods/resize` subresource, with no pod recreation; the live resize
  status (Deferred / Infeasible) is shown.
- **Rollout history & rollback** — a side-by-side template diff across revisions and
  one-click revert for Deployments, StatefulSets and DaemonSets.
