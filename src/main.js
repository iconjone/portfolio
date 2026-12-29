import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import './style.css';

// ------------------------------------------------------------------------
// Legacy hash redirect: /#writing/<slug> -> /writing/<slug>/
// ------------------------------------------------------------------------
const legacyWritingMatch = window.location.hash.match(/^#writing\/([a-z0-9-]+)$/i);
if (legacyWritingMatch && (window.location.pathname === '/' || window.location.pathname === '/index.html')) {
  window.location.replace(`/writing/${legacyWritingMatch[1]}/`);
}

// ------------------------------------------------------------------------
// Theme Controller (Auto System Default + Explicit Light / Dark Override)
// ------------------------------------------------------------------------
const THEME_KEY = 'js-portfolio-theme-v3';
const THEME_MODES = ['auto', 'light', 'dark'];
const THEME_LABELS = { auto: 'Auto', light: 'Light', dark: 'Dark' };
const mediaDark = window.matchMedia('(prefers-color-scheme: dark)');

function getStoredThemeMode() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (THEME_MODES.includes(saved)) return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'auto';
}

function resolveTheme(mode) {
  if (mode === 'dark') return 'dark';
  if (mode === 'light') return 'light';
  return mediaDark.matches ? 'dark' : 'light';
}

function applyTheme(mode) {
  const resolved = resolveTheme(mode);
  document.documentElement.dataset.theme = resolved;
  document.documentElement.dataset.themeMode = mode;
  document.documentElement.style.colorScheme = resolved;

  const label = THEME_LABELS[mode] || 'Auto';
  document.querySelectorAll('.theme-toggle-trigger').forEach((btn) => {
    const labelSlot = btn.querySelector('.theme-label');
    if (labelSlot) labelSlot.textContent = label;
    btn.setAttribute('aria-label', `Theme: ${label} (click to switch)`);
    btn.setAttribute('title', `Theme: ${label} · click to switch`);
  });
}

let currentThemeMode = getStoredThemeMode();
applyTheme(currentThemeMode);

document.querySelectorAll('.theme-toggle-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextIdx = (THEME_MODES.indexOf(currentThemeMode) + 1) % THEME_MODES.length;
    currentThemeMode = THEME_MODES[nextIdx];
    try {
      localStorage.setItem(THEME_KEY, currentThemeMode);
    } catch {
      // Ignore storage write errors
    }
    applyTheme(currentThemeMode);
  });
});

mediaDark.addEventListener('change', () => {
  if (currentThemeMode === 'auto') {
    applyTheme('auto');
  }
});

// ------------------------------------------------------------------------
// Data: Interactive Silicon-to-Service Architecture Layers (Home)
// ------------------------------------------------------------------------
const STACK_LAYERS = {
  agents: {
    label: 'Applied AI Platform · Dell Technologies (2026–Present)',
    text: "Architected Dell's enterprise agentic orchestration platform — custom agent execution harnesses, isolated container/Kubernetes worker sandboxes, RL-driven model routing, and automated benchmark evaluation infrastructure.",
    chips: ['Agent Harnesses', 'RL Model Routing', 'K8s Sandboxes', 'ACP / A2A', 'ML Evals']
  },
  inference: {
    label: 'Dell Pro AI Studio · On-Device Gen AI (2023–2026)',
    text: 'Tech lead for a local LLM inference server with NPU acceleration and a BERT-based smart routing model. Defined the deployment pipeline roadmap and shipped agentic frameworks for self-healing PCs (Automated Serviceability) and SCA remediation (Automated Developer).',
    chips: ['NPU Acceleration', 'Local LLM Server', 'BERT Routing', 'TensorFlow', 'C++']
  },
  firmware: {
    label: 'UEFI Firmware & Hardware Security · Dell & Patents',
    text: 'Engineered BIOS driver golden-hash validation (Patented Level Ordering System), a USB HID injection hardware firewall with AI exfiltration detection (2 Patents), encrypted BIOS messaging, automated fault-log RCA, and BitLocker HW/SW verification.',
    chips: ['UEFI / BIOS', 'Secure USB (2 Patents)', 'Golden Hash', 'BitLocker', 'C / C#']
  },
  hardware: {
    label: 'Rogo Fit (Founder) & Vibin Capstone · Custom Silicon to Mobile',
    text: 'Designed custom PCBs, embedded firmware, physical enclosures, and a React Native mobile application for an AI-powered fitness wearable, leading engineering, design, and marketing from prototype to product.',
    chips: ['PCB Design', 'Embedded Firmware', 'React Native', 'DSP / Transducers', 'Product Lead']
  }
};

// ------------------------------------------------------------------------
// Data: Project Case Studies (Home & Projects page)
// ------------------------------------------------------------------------
const PROJECTS = {
  'applied-ai-platform': {
    eyebrow: 'Enterprise AI Architecture · Custom Agent Harness · 2026–Present',
    title: 'Applied AI Orchestration Platform',
    summary:
      "Tech Lead and architect of Dell's enterprise agentic AI orchestration platform — built around a custom native agent execution harness, a two-plane Kubernetes control/execution architecture, 2-tier context compaction with a mechanical file ledger, and real-harness benchmark evaluations.",
    challenge:
      'Production agentic AI breaks when teams rely on thin prompt wrappers, static model bindings, and ephemeral hosts that forget work on compaction or pod restarts. Long-running autonomous jobs need a real custom execution harness, deterministic guards, durable workspaces, label-aware cluster scheduling, and honest regression benchmarks.',
    diagrams: [
      {
        label: '1. Two-Plane Platform',
        title: 'Two-Plane Architecture — Control Plane & Custom Agent Harness',
        caption:
          'Workers dial out to the multi-pod control plane over a typed WebSocket wire protocol. Every Kubernetes job gets its own isolated pod and durable PVC workspace.',
        html: `
          <div class="grid grid-cols-3 gap-2.5 mb-3.5">
            <div class="arch-stat-box">
              <div class="text-base font-bold tracking-tight text-ink tabular-nums">3–8 Pods</div>
              <div class="font-mono text-[0.65rem] text-ink-muted">Multi-mode backend (HPA)</div>
            </div>
            <div class="arch-stat-box">
              <div class="text-base font-bold tracking-tight text-ink">1 Pod + 1 PVC</div>
              <div class="font-mono text-[0.65rem] text-ink-muted">Per job, durable workspace</div>
            </div>
            <div class="arch-stat-box">
              <div class="text-base font-bold tracking-tight text-ink tabular-nums">600 Turns</div>
              <div class="font-mono text-[0.65rem] text-ink-muted">Ceiling per custom harness run</div>
            </div>
          </div>
          <div class="arch-diagram">
            <div class="arch-tier">
              <div class="arch-tier-label"><span>Clients</span><span>Unified Multi-Surface Ingress</span></div>
              <div class="arch-chip-row">
                <span class="arch-svc">Web</span>
                <span class="arch-svc">Mobile</span>
                <span class="arch-svc">CLI</span>
                <span class="arch-svc">IDE / Desktop</span>
                <span class="arch-svc">Chat Bots</span>
              </div>
            </div>
            <div class="arch-conn"><span class="arch-conn-line"></span><span class="arch-conn-tag">REST + WebSocket</span></div>
            <div class="arch-tier arch-tier-cp">
              <div class="arch-tier-label arch-tier-label-primary"><span>Control Plane</span><span>Multi-Pod Backend + Leader Election</span></div>
              <div class="arch-chip-row mb-2">
                <span class="arch-svc arch-svc-hl">Job Scheduler</span>
                <span class="arch-svc">Auth / SSO</span>
                <span class="arch-svc">Secrets</span>
                <span class="arch-svc">Pulse Telemetry</span>
                <span class="arch-svc">Eval Engine</span>
                <span class="arch-svc">MCP / A2A / ACP</span>
              </div>
              <div class="arch-chip-row pt-2 border-t border-line-subtle">
                <span class="arch-svc">Pod Mesh</span>
                <span class="arch-svc">Redis Backplane</span>
                <span class="arch-svc">PostgreSQL + Pooling</span>
                <span class="arch-svc">Object Storage</span>
              </div>
            </div>
            <div class="arch-conn arch-conn-primary"><span class="arch-conn-line"></span><span class="arch-conn-tag">Typed WebSocket Wire over wss:// (workers dial out)</span></div>
            <div class="arch-tier arch-tier-ep">
              <div class="arch-tier-label arch-tier-label-ok"><span>Execution Plane · Custom Native Agent Harness</span><span>Built From Scratch</span></div>
              <div class="arch-chip-row mb-2.5">
                <span class="arch-svc arch-svc-ok">Custom Agent Harness</span>
                <span class="arch-svc">ACP Agent</span>
                <span class="arch-svc">Docker / Container</span>
                <span class="arch-svc">Kubernetes Exec</span>
              </div>
              <div class="grid grid-cols-3 gap-2">
                <div class="arch-pod-box"><strong class="text-ink">Job Pod A</strong><span class="text-ink-muted">Durable PVC</span><span class="text-primary">/workspace</span></div>
                <div class="arch-pod-box"><strong class="text-ink">Job Pod B</strong><span class="text-ink-muted">Durable PVC</span><span class="text-primary">/workspace</span></div>
                <div class="arch-pod-box border-dashed"><strong class="text-ink">...</strong><span class="text-ink-muted">1 pod + 1 PVC</span><span class="text-ink-muted">isolated per job</span></div>
              </div>
            </div>
            <div class="arch-conn"><span class="arch-conn-line"></span><span class="arch-conn-tag">Streaming + Parallel Tool Calls + RL Model Router</span></div>
            <div class="arch-tier">
              <div class="arch-tier-label"><span>Model Providers</span><span>Cost, Latency &amp; Quality Optimized</span></div>
              <div class="arch-chip-row">
                <span class="arch-svc">Frontier Reasoning LLMs</span>
                <span class="arch-svc">Domain-Specialized Models</span>
                <span class="arch-svc">Local On-Device NPU SLMs</span>
              </div>
            </div>
          </div>
        `
      },
      {
        label: '2. Custom Harness Loop',
        title: 'Custom Agent Harness — 600-Turn Loop & Mechanical Guards',
        caption:
          'Mode-agnostic native runtime: parallel tool execution, secret redaction before any pulse leaves the worker, background command parking, and deterministic completion gates.',
        html: `
          <div class="rounded-xl p-4 bg-canvas border border-line-subtle font-mono text-xs leading-relaxed text-ink overflow-x-auto mb-3.5">
            <pre class="m-0"><code>while turn &lt; 600:
  ingest pending input          # user messages, background completions
  maybe compress context        # 2-tier prune + summary + file ledger
  call LLM (retry + recovery)   # streaming pulse + per-provider size budget
  if tool calls:  run in parallel, redact secrets, check completion gate
  else:           mode hook: nudge | park (idle release) | wait for user
  guards:         repetition (3/5/8), truncation (3x), schema repair</code></pre>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div class="arch-stat-box">
              <div class="font-mono text-[0.68rem] uppercase text-primary font-semibold">Parallel Tools &amp; Redaction</div>
              <p class="m-0 mt-1 text-ink-muted leading-relaxed">Tool calls in a single turn execute in parallel. Env secrets are mechanically scrubbed before any telemetry pulse leaves the worker.</p>
            </div>
            <div class="arch-stat-box">
              <div class="font-mono text-[0.68rem] uppercase text-primary font-semibold">Background Park &amp; Idle Release</div>
              <p class="m-0 mt-1 text-ink-muted leading-relaxed">Long builds park the loop instead of polling (preventing false repeat triggers). Idle compute releases while the PVC stays intact.</p>
            </div>
            <div class="arch-stat-box">
              <div class="font-mono text-[0.68rem] uppercase text-emerald-ok font-semibold">Repetition &amp; Truncation Guards</div>
              <p class="m-0 mt-1 text-ink-muted leading-relaxed">Escalates at 3 / 5 / 8 identical turns and aborts stuck loops early; 3 consecutive cut-offs fail cleanly rather than burning tokens.</p>
            </div>
            <div class="arch-stat-box">
              <div class="font-mono text-[0.68rem] uppercase text-emerald-ok font-semibold">Required-Output Gate</div>
              <p class="m-0 mt-1 text-ink-muted leading-relaxed">Validates declared deliverables on task completion, reporting all missing outputs at once before allowing the run to finish.</p>
            </div>
          </div>
        `
      },
      {
        label: '3. Context & Snapshots',
        title: '2-Tier Context Management & Durable Workspace Lifecycle',
        caption:
          'Long-running jobs never lose file state across compactions or pod restarts: cluster annotations and a mechanical file ledger act as the source of truth.',
        html: `
          <div class="space-y-4">
            <div class="arch-tier">
              <div class="arch-tier-label arch-tier-label-primary"><span>Context Compaction Pipeline</span><span>Zero Model-Memory Reliance</span></div>
              <div class="arch-flow mb-2.5">
                <span class="arch-flow-step">Measure pressure (fresh + cached)</span>
                <em class="arch-flow-arrow">&rarr;</em>
                <span class="arch-flow-step is-warm">Soft tier: deterministic prune</span>
                <em class="arch-flow-arrow">&rarr;</em>
                <span class="arch-flow-step">Hard tier: LLM summary + hysteresis</span>
                <em class="arch-flow-arrow">&rarr;</em>
                <span class="arch-flow-step is-hot">Re-inject mechanical file ledger</span>
              </div>
              <p class="m-0 text-xs text-ink-muted leading-relaxed">
                Files read, written, and edited are extracted mechanically from structured tool-call arguments — never trusted to LLM summary memory — and the top working set is re-injected verbatim after compaction.
              </p>
            </div>

            <div class="arch-tier">
              <div class="arch-tier-label arch-tier-label-ok"><span>Workspace Storage Lifecycle</span><span>Cluster State Is Source of Truth</span></div>
              <div class="arch-flow mb-2.5">
                <span class="arch-flow-step is-hot">Hot: Pod + PVC</span>
                <em class="arch-flow-arrow">30 min &rarr;</em>
                <span class="arch-flow-step is-warm">Warm: PVC only</span>
                <em class="arch-flow-arrow">snapshot &rarr;</em>
                <span class="arch-flow-step">Cold: tar.gz in Object Storage</span>
                <em class="arch-flow-arrow">72 h &rarr;</em>
                <span class="arch-flow-step">Expired</span>
              </div>
              <div class="rounded-lg p-3 bg-canvas border border-line-subtle font-mono text-[0.7rem] text-ink overflow-x-auto">
                <pre class="m-0"><code>resume(job):
  if pod alive (hot)      -&gt; instant reattach
  elif durable PVC exists -&gt; new pod, same PVC (zero re-clone)
  elif cold snapshot      -&gt; new PVC + SHA-256 verified restore
  else                    -&gt; fresh clone</code></pre>
              </div>
            </div>
          </div>
        `
      },
      {
        label: '4. Eval Engine',
        title: 'Real-Harness Benchmark Eval Engine (Hub Topology)',
        caption:
          'Benchmarks the exact production custom harness on Terminal-Bench waves — no special eval agent, with infra failures separated cleanly from quality scores.',
        html: `
          <div class="arch-diagram">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div class="arch-tier">
                <div class="arch-tier-label"><span>Admin UI</span></div>
                <div class="text-xs font-semibold text-ink">Eval Runs &amp; Budgets</div>
                <div class="font-mono text-[0.68rem] text-ink-muted mt-0.5">Wave concurrency &amp; caps</div>
              </div>
              <div class="arch-tier arch-tier-cp">
                <div class="arch-tier-label arch-tier-label-primary"><span>Backend Hub</span></div>
                <div class="text-xs font-semibold text-ink">Runs, Waves &amp; Trials</div>
                <div class="font-mono text-[0.68rem] text-ink-muted mt-0.5">Exactly-once business keys</div>
              </div>
              <div class="arch-tier">
                <div class="arch-tier-label"><span>Runner Pod</span></div>
                <div class="text-xs font-semibold text-ink">Wave Orchestrator</div>
                <div class="font-mono text-[0.68rem] text-ink-muted mt-0.5">Pinned digests &amp; versions</div>
              </div>
            </div>
            <div class="arch-conn arch-conn-primary"><span class="arch-conn-line"></span><span class="arch-conn-tag">Dispatches trial jobs to real workers · Runner provisions sandbox pods</span></div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div class="arch-tier arch-tier-ep">
                <div class="arch-tier-label arch-tier-label-ok"><span>Production Worker</span></div>
                <div class="text-xs font-semibold text-ink">Real Custom Agent Harness</div>
                <div class="font-mono text-[0.68rem] text-ink-muted mt-0.5">Executes tools over K8s exec · LLM keys stay off sandboxes</div>
              </div>
              <div class="arch-tier border-dashed">
                <div class="arch-tier-label"><span>Isolated Sandbox Pods</span></div>
                <div class="text-xs font-semibold text-ink">Terminal-Bench Task + Verifier</div>
                <div class="font-mono text-[0.68rem] text-ink-muted mt-0.5">FailedInfra retried (never scored as 0)</div>
              </div>
            </div>
          </div>
        `
      }
    ],
    architecture: [
      '<strong>Two-Plane Control &amp; Execution:</strong> Separated a multi-pod control plane (HPA 3–8 pods, pod mesh, Redis backplane, Postgres leader election, label-aware scheduling with refusal backoff and node-affinity pins) from isolated execution workers that dial out over a typed WebSocket wire protocol.',
      '<strong>Custom Native Agent Harness (Built From Scratch):</strong> Engineered a 600-turn mode-agnostic runtime with parallel tool execution, mechanical secret redaction before telemetry leaves the worker, background command parking with idle compute release, repetition/truncation guards, and required-output completion gates.',
      '<strong>2-Tier Context Compaction &amp; Mechanical File Ledger:</strong> Measures true pressure (fresh + cached tokens), prunes stale tool outputs deterministically in the soft tier, summarizes with hysteresis in the hard tier, and re-injects an exact file ledger extracted mechanically from tool arguments.',
      '<strong>Durable K8s Workspaces &amp; Real-Harness Eval Engine:</strong> Provisions 1 isolated job pod + 1 durable PVC per job with Hot &rarr; Warm &rarr; Cold (SHA-256 verified object-storage snapshot) lifecycle and instant cross-node resume, paired with a hub-topology Terminal-Bench eval engine running the exact production harness.'
    ],
    impact:
      'Established Dell’s production backbone for autonomous enterprise AI workflows across engineering and business units, driving 20+ pending patent filings across custom agent harnesses, context management, inference optimization, and RL routing.',
    stack: ['Custom Agent Harness', 'RL Model Routing', 'Kubernetes / PVCs', 'WebSocket Protocol', 'Redis / PostgreSQL', 'MCP / ACP / A2A', 'Terminal-Bench Evals', 'Python', 'C# / .NET', 'Go']
  },
  'dell-pro-ai-studio': {
    eyebrow: 'On-Device Gen AI · Dell Technologies · 2023–2026',
    title: 'Dell Pro AI Studio & Agentic Frameworks',
    summary:
      'Tech lead for local NPU-accelerated LLM serving, BERT-based inference routing, and cross-functional agentic frameworks across client devices and developer workflows.',
    challenge:
      'Running capable LLMs locally on client PCs demands careful orchestration of NPU silicon, tight memory budgets, and intelligent routing between lightweight local models and larger endpoints without degrading developer or end-user experience.',
    architecture: [
      'Led engineering for a local LLM inference server leveraging NPU acceleration for low-latency on-device execution.',
      'Trained and deployed a BERT-based smart routing classifier to dispatch inference requests based on task complexity, latency targets, and cost.',
      'Defined the technical roadmap for model packaging, deployment, and inference pipeline architecture.',
      'Partnered cross-functionally to ship Automated Serviceability (self-healing PCs) and Automated Developer (SCA remediation and automated feature generation), alongside prior Cloud/Client AI Trusted Profile anomaly detection work on Dell Trusted Device.'
    ],
    impact:
      'Enabled reliable on-device generative AI execution across Dell platforms and accelerated enterprise agent adoption in both PC serviceability and software engineering.',
    repoUrl: 'https://github.com/iconjone/dell-pro-ai-studio',
    repoLabel: 'iconjone/dell-pro-ai-studio',
    stack: ['NPU Acceleration', 'LLM Inference', 'BERT Routing', 'Python', 'C/C++', 'C#', 'TensorFlow', 'CI/CD']
  },
  'i-was-here': {
    eyebrow: 'iOS App Store · iwashere.now · 2026',
    title: 'HERE — I WAS HERE. (iwashere.now)',
    summary:
      'A physical-world social graph and permanent census of human presence. Shipped on the Apple App Store with zero accounts, zero tracking, and cryptographic presence anchored to real-world NFC & QR Nodes.',
    challenge:
      'Modern social feeds optimize for endless couch scrolling and algorithmic churn while harvesting user identity. HERE. flips the model: you cannot interact remotely — you must physically stand at a location, authenticate without creating an account, and leave an immutable artifact even in spotty dead-zone connectivity.',
    architecture: [
      'Accountless Cryptographic Identity (The Signet): Generates a hardware-backed UUID v4 Signet stored directly in the iOS Secure Enclave via keychain — zero emails, passwords, profiles, or tracking, with a 12-word Deep Archive Key for device migration.',
      'Physical Presence Lock: Combines native NFC NDEF URI tapping and live vision-camera QR scanning with a 30-meter PostGIS geodetic verification check before unlocking a location’s Index.',
      'Immutable Artifacts & Local-First Sync: Supports five constrained artifacts (Signature, 140-char Statement, live camera-only watermarked Vision with coordinates & timestamp, 15s Frequency audio, and binary Query polls) with a local-first Dead Zone queue that commits automatically once signal returns.',
      'Spatial Discovery & Ghost Protocol: Built a live camera pass-through Lens with Nearby Nodes radar, a 3D spatial map + heading compass, an Epoch timeline scrubber, and delayed Ghost Protocol notifications ("Someone is standing where you once stood").'
    ],
    impact:
      'Shipped live on the Apple App Store (iPhone, Apple Silicon Mac, and Apple Vision) with Apple’s "Data Not Collected" privacy label and live web presence at iwashere.now.',
    links: [
      { label: 'Visit iwashere.now', url: 'https://iwashere.now', primary: true },
      { label: 'Download on App Store', url: 'https://apps.apple.com/us/app/here-i-was-here/id6758072985' }
    ],
    stack: ['React Native', 'iOS / Secure Enclave', 'NFC & Vision Camera', 'PostGIS', 'Node.js', 'S3 / Local-First'],
    gallery: [
      {
        src: '/images/here/panorama.webp',
        label: 'Full Spread',
        title: 'HERE — I WAS HERE. · Complete App Flow',
        caption:
          'End-to-end "Translucent Absolute" interface: live QR/NFC Node scanning, Geodetic Lock card deck, radial Aperture capture menu, and 3D spatial Node compass.',
        alt: 'HERE — I WAS HERE. panoramic App Store showcase showing Lens, Index, Aperture, and Node Radar screens'
      },
      {
        src: '/images/here/lens-index.webp',
        label: 'Lens & Index',
        title: 'The Lens, Signet Identity & Location Index',
        caption:
          'Pass-through camera reticle scanning physical QR/NFC Nodes, hardware-backed Signet UUID, Nearby Nodes list, Geodetic Lock coordinates, and swipeable Statement & Vision cards.',
        alt: 'HERE — I WAS HERE. Lens scanner, Nearby Nodes, and Geodetic Lock Index screens'
      },
      {
        src: '/images/here/aperture-vision.webp',
        label: 'The Aperture',
        title: 'The Aperture & Live Vision Capture',
        caption:
          'Radial input selector for etching immutable Artifacts (Vision, Statement, Frequency, Signature, Drop) with a camera-only capture constraint — no gallery uploads or filters.',
        alt: 'HERE — I WAS HERE. radial Aperture menu and live Vision camera screen'
      },
      {
        src: '/images/here/node-radar.webp',
        label: 'Node Radar',
        title: '3D Spatial Map, Heading Compass & Class Hierarchy',
        caption:
          'Real-time distance and bearing compass guiding users on foot to nearby physical Nodes alongside progression across discovered Nodes and Marks.',
        alt: 'HERE — I WAS HERE. 3D Node map and live heading compass showing 59 ft to nearest Node'
      }
    ]
  },
  'rogo-fit': {
    eyebrow: 'Founder · Hardware Startup · rogo.fit (2022–2025)',
    title: 'Rogo Fit — Smart Gyms Anywhere',
    summary:
      'Founded a hardware startup retrofitting AI-powered workout tracking and real-time guidance onto any gym equipment — owning custom PCB design, embedded firmware, mechanical enclosure iteration, iOS/React Native software, and team leadership.',
    challenge:
      'Turning arbitrary dumbbells, barbells, cable machines, and bodyweight stations into smart equipment requires an ultra-compact, rugged clip-on sensor with accurate multi-axis kinematics, millimeter-level displacement sensing, reliable BLE telemetry, and an intuitive workout coaching interface.',
    architecture: [
      'Custom Hardware & PCB (Rogo V2.0): Designed an ultra-compact custom Altium PCB built around an ESP32-PICO-V3-02 wireless SiP with 2.4 GHz SMD chip antenna, ST VL53L1CX 4m Time-of-Flight laser ranging sensor, Bosch BMI160 6-axis IMU + BMM150 magnetometer (9-DOF motion fusion), USB-C Li-Ion charging (TP4056 + protection), and dual WS2812B status LEDs.',
      'Enclosure & Industrial Design: Iterated through 10+ 3D-printed and molded clip-on enclosure revisions engineered to clamp securely across varied dumbbell/barbell handles with a recessed optical window for the ToF sensor.',
      'Embedded Firmware & Mobile App: Built low-level C/C++ sensor fusion and BLE streaming firmware paired with a shipped iOS / React Native app surfacing live rep counting, bar velocity (m/s), range-of-motion waveforms, and power output analytics.',
      'Founder Leadership: Led engineers, industrial designers, and marketers through hardware prototyping, gym pilot testing, and App Store launch.'
    ],
    impact:
      'Took an original hardware concept end-to-end from blank schematic to fabricated V2 PCBs, custom clip-on enclosures, rogo.fit web presence, and a live Apple App Store release.',
    links: [
      { label: 'Visit rogo.fit', url: 'https://rogo.fit', primary: true },
      { label: 'Download on App Store', url: 'https://apps.apple.com/us/app/rogo-fit/id1672924915' }
    ],
    stack: ['Altium PCB', 'ESP32-PICO', 'VL53L1CX ToF', 'BMI160 / BMM150', 'Embedded C/C++', 'React Native', 'Enclosure CAD'],
    gallery: [
      {
        src: '/images/rogo/dumbbell-hero.webp',
        label: 'Equipment Mount',
        title: 'Rogo Fit — Universal Gym Equipment Retrofit',
        caption:
          'Clips directly onto dumbbells, barbells, cable stacks, or gym machines to capture rep velocity, range of motion, and power output in real time.',
        alt: 'Rogo Fit matte-black hardware sensor clipped onto a gym dumbbell handle'
      },
      {
        src: '/images/rogo/pcb-v2.webp',
        label: 'Rogo V2.0 PCB',
        title: 'Custom PCB — Rogo V2.0 Fabrication Render',
        caption:
          'Rendered directly from the Rogo V2.0 Altium Gerbers: ESP32-PICO-V3-02 MCU, central VL53L1CX Time-of-Flight optical sensor, BMI160 6-axis IMU, BMM150 magnetometer, dual WS2812B LEDs, 2.4 GHz chip antenna, and exposed ENIG gold logo.',
        alt: 'Rogo V2.0 custom PCB Gerber render showing ESP32 MCU, ToF laser sensor, IMU, magnetometer, and gold Rogo logo'
      },
      {
        src: '/images/rogo/device-render.webp',
        label: 'Enclosure CAD',
        title: 'Custom Clip-On Enclosure & Optical Aperture',
        caption:
          'Industrial enclosure render featuring the recessed center Time-of-Flight optical window, dual status LED ports, ribbed flexible clamp, and embossed Rogo mark.',
        alt: '3D studio render of the matte-black Rogo Fit clip-on hardware enclosure'
      },
      {
        src: '/images/rogo/app-screens.webp',
        label: 'iOS App',
        title: 'Rogo Fit iOS App — Live Rep, ROM & Power Telemetry',
        caption:
          'Shipped App Store companion app displaying real-time set/rep tracking, lift velocity (m/s), Range of Motion curves, and Power progression across exercises.',
        alt: 'Rogo Fit iOS App Store screenshots showing Bench Press tracking, Range of Motion graphs, Power stats, and velocity gauge'
      }
    ]
  },
  'zoom-utils': {
    eyebrow: 'Browser Extension · Chrome / Firefox / Edge · 10,000+ Users',
    title: 'Zoom Utils (ZoomUtils.com)',
    summary:
      'A cross-browser extension built during COVID-19 to organize recurring Zoom meetings, detect links on any page, send reminders, and auto-join classes hands-free.',
    challenge:
      'When universities and schools abruptly shifted online, students, educators, and elderly users had to dig through scattered emails and LMS portals every day for meeting links, passcodes, and schedules.',
    architecture: [
      'Built a lightweight WebExtension shipping across Chrome, Firefox, and Microsoft Edge with recurring day/time scheduling, desktop launch notifications, and optional hands-free auto-join.',
      'Added automatic in-page Zoom URL detection ("+ Add Zoom Link From Page") so users could save meeting links directly from Gmail or course portals in one click.',
      'Designed both Light and Dark mode popup interfaces with drag-and-drop class ordering, notes, and instant zero-account local storage.'
    ],
    impact:
      'Scaled organically to 10,000+ active users across students, educators, essential workers, and elderly users — featured by The Harvard Crimson, Texas A&M Engineering, Fox 7 Austin, KENS 5, ABC 25, and KAGS.',
    links: [
      { label: 'Watch Promo Video', url: 'https://www.youtube.com/watch?v=5y7kuCwwaDo', primary: true }
    ],
    repoUrl: 'https://github.com/iconjone/ZoomUtils',
    repoLabel: 'iconjone/ZoomUtils',
    stack: ['JavaScript', 'Chrome / Firefox / Edge APIs', 'HTML / CSS', 'Product Distribution'],
    gallery: [
      {
        src: '/images/zoomutils/schedule-notify.webp',
        label: 'Schedule & Notify',
        title: 'Recurring Class Schedule & Auto-Join Alerts (Dark Mode)',
        caption:
          'Configure weekly recurring meeting days and times (e.g., MWF 8:00 AM, TTh 1:30 PM) with desktop browser notifications and optional hands-free auto-join.',
        alt: 'Zoom Utils dark mode schedule editor and Chrome notification toast for CSCE 222'
      },
      {
        src: '/images/zoomutils/auto-detect.webp',
        label: 'Auto-Detect Link',
        title: 'One-Click Zoom Link Detection from Any Webpage',
        caption:
          'Automatically spots Zoom URLs open in Gmail or course portals and surfaces "+ ADD ZOOM LINK FROM PAGE" inside the popup header.',
        alt: 'Zoom Utils dark mode popup detecting a Zoom meeting link inside Gmail'
      },
      {
        src: '/images/zoomutils/one-click-join.webp',
        label: 'One-Click Join',
        title: 'Instant Meeting Launcher & Notes (Light Mode)',
        caption:
          'Keep recurring classes (ESET 210, CSCE 222, PHYS 207) with meeting IDs and quick reminders one click away from the browser toolbar.',
        alt: 'Zoom Utils light mode popup showing saved classes with Join Now tooltip',
        lightSurface: true
      },
      {
        src: '/images/zoomutils/drag-reorder.webp',
        label: 'Drag & Reorder',
        title: 'Drag-and-Drop Organization & Toolbar Badge',
        caption:
          'Reorder classes visually by priority or daily schedule, paired with an automatic toolbar "ADD" badge whenever a Zoom link is detected on the active tab.',
        alt: 'Zoom Utils drag-and-drop class reordering with toolbar ADD badge',
        lightSurface: true
      }
    ]
  },
  'vibin-capstone': {
    eyebrow: 'Texas A&M ESET Capstone · 4-Layer PCB & Embedded DSP',
    title: 'Vibin — Tactile Haptic Audio Chair',
    summary:
      'End-to-end embedded hardware and software system integrating 6 acoustic tactile transducers into an office chair to deliver vibroacoustic therapy — converting low-frequency audio streams into synchronized physical vibration.',
    challenge:
      'Delivering clean, responsive haptic immersion from wireless audio sources required an integrated mixed-signal board: low-noise isolation between switching power rails and audio paths, matched I2S digital buses between dual wireless MCUs and a dedicated DSP, high-efficiency Class-D amplification with thermal dissipation, and clean mechanical coupling into furniture without audible rattle.',
    architecture: [
      'Designed a custom 4-layer PCB (Vibin Engineering Rev 1.0) in Altium with split ground/power planes, USB-C PD + dual-UART programming interface, and four dedicated switching buck regulators (5V analog, 5V digital, 3.3V, and 1.2V DSP core).',
      'Built the mixed-signal audio pipeline around dual ESP32-WROVER modules (Bluetooth sink + wireless control/output), an Analog Devices ADAU1452 SigmaDSP placed at 45° for matched I2S bus routing, and three Infineon Merus Audio (MA12070P) stereo Class-D amplifiers driving 6 transducer channels.',
      'Developed PlatformIO embedded firmware (Wi-Fi/Bluetooth control, I2S routing, I2C DSP register control), SigmaStudio crossover/EQ profiles, a 3D-printed PCB enclosure, and a React Native / Expo companion app for 6-zone chair control.'
    ],
    impact:
      'Delivered a complete, fabricated electro-mechanical tactile audio chair — from 4-layer Altium schematics and Gerbers to embedded firmware and mobile app — as a Texas A&M Embedded Systems Engineering Technology capstone.',
    repoUrl: 'https://github.com/iconjone/Vibin',
    repoLabel: 'iconjone/Vibin',
    stack: ['Altium Designer', '4-Layer PCB', 'ADAU1452 DSP', 'Merus Class-D Amp', 'ESP32 / I2S', 'React Native / Expo', 'C/C++'],
    gallery: [
      {
        src: '/images/vibin/pcb-top.webp',
        label: 'PCB Top (Rev 1.0)',
        title: '4-Layer PCB Top — Vibin Engineering Rev 1.0',
        caption:
          'Rendered directly from the Altium fabrication Gerbers: dual ESP32-WROVER modules (top), 45°-rotated ADAU1452 DSP (center), 3× Merus Audio Class-D amplifiers (right), USB-C PD + dual-UART (left), and 3 switching buck regulators (bottom).',
        alt: 'Vibin Engineering Rev 1.0 custom 4-layer PCB top Gerber render with ENIG gold pads and silkscreen'
      },
      {
        src: '/images/vibin/pcb-stackup.webp',
        label: '4-Layer Stackup',
        title: '4-Layer Copper Stackup & Signal Routing',
        caption:
          'All four fabricated copper layers composited together — Top Signal (brass), Inner Plane 1 (cyan), Inner Plane 2 (amber), and Bottom Signal (emerald) — showing split analog/digital power pours and multi-layer I2S routing.',
        alt: 'Four-layer copper stackup visualization of the Vibin PCB showing all four signal and power planes'
      },
      {
        src: '/images/vibin/pcb-bottom.webp',
        label: 'PCB Bottom',
        title: 'Bottom Layer & Thermal Via Arrays',
        caption:
          'Back-side board view showing dense thermal via stitching underneath the three Class-D amplifiers and switching power regulators, bottom-side decoupling capacitors, and secondary I2S traces.',
        alt: 'Vibin Rev 1.0 PCB bottom layer Gerber render showing thermal via arrays and decoupling components'
      },
      {
        src: '/images/vibin/schematic-dsp.webp',
        label: 'DSP Schematic',
        title: 'Altium Schematic — ADAU1452 Digital Signal Processor',
        caption:
          'Multi-sheet schematic excerpt for the ADAU1452WBCPZ150 SigmaDSP: 12.288 MHz crystal clock, four I2S serial audio buses feeding the three stereo Class-D amplifier stages, power bypass network, and sequenced 3.3V/1.2V load switches.',
        alt: 'Altium schematic of the Vibin ADAU1452 Digital Signal Processor and I2S audio buses',
        lightSurface: true
      },
      {
        src: '/images/vibin/chair-zones.webp',
        label: 'Chair Zones',
        title: '6-Zone Tactile Transducer Chair Layout',
        caption:
          'Physical transducer placement mapped across six independent zones (upper back, lumbar, and seat) controlled wirelessly from the React Native companion app.',
        alt: 'Vibin office chair diagram highlighting six tactile transducer zones across upper back, lumbar, and seat'
      }
    ]
  }
};

// ------------------------------------------------------------------------
// Interactive Stack Explorer (Home)
// ------------------------------------------------------------------------
const stackButtons = document.querySelectorAll('.stack-layer-btn');
const stackLabel = document.getElementById('stack-detail-label');
const stackText = document.getElementById('stack-detail-text');
const stackChips = document.getElementById('stack-detail-chips');

if (stackButtons.length && stackLabel && stackText && stackChips) {
  function selectStackLayer(key) {
    const data = STACK_LAYERS[key];
    if (!data) return;

    stackButtons.forEach((btn) => {
      const isMatch = btn.dataset.layer === key;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    stackLabel.textContent = data.label;
    stackText.textContent = data.text;
    stackChips.innerHTML = data.chips
      .map((chip) => `<span class="chip-mini">${chip}</span>`)
      .join('');
  }

  stackButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectStackLayer(btn.dataset.layer));
  });
}

// ------------------------------------------------------------------------
// Interactive Applied AI Control Plane Strip (Home)
// ------------------------------------------------------------------------
const ARCH_STAGES = {
  ingress: {
    title: 'Two-Plane Control & Label-Aware Scheduling',
    desc: 'Multi-pod backend backed by a pod mesh, Redis backplane, and Postgres queue — workers dial out over a typed WebSocket protocol with refusal backoff and node-affinity pins.',
    badge: '3–8 HPA Pods · Zero Hot Loops'
  },
  control: {
    title: 'Custom Native Agent Harness (Built From Scratch)',
    desc: 'Mode-agnostic 600-turn agent loop with parallel tool execution, mechanical secret redaction before pulses leave the worker, background command parking, and repetition/output guards.',
    badge: '600-Turn Custom Runtime'
  },
  exec: {
    title: '2-Tier Context Compaction, File Ledger & Durable PVCs',
    desc: 'Soft deterministic pruning + hard summarization with hysteresis, an exact mechanical file ledger extracted from tool calls, and 1 Job Pod + 1 PVC with Hot → Warm → Cold S3 snapshots.',
    badge: '1 Pod + 1 PVC / Job'
  },
  evals: {
    title: 'Real-Harness Benchmark Eval Engine',
    desc: 'Hub topology executing Terminal-Bench waves with the exact production custom harness in isolated sandbox pods, separating FailedInfra retries from model quality scores.',
    badge: 'Honest Scoring · Pinned Digests'
  }
};

const archButtons = document.querySelectorAll('.arch-btn');
const archTitle = document.getElementById('arch-title');
const archDesc = document.getElementById('arch-desc');
const archBadge = document.getElementById('arch-badge');

if (archButtons.length && archTitle && archDesc && archBadge) {
  archButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const stage = ARCH_STAGES[btn.dataset.node];
      if (!stage) return;
      archButtons.forEach((b) => {
        const isMatch = b === btn;
        b.classList.toggle('active', isMatch);
        b.setAttribute('aria-selected', String(isMatch));
      });
      archTitle.textContent = stage.title;
      archDesc.textContent = stage.desc;
      archBadge.textContent = stage.badge;
    });
  });
}

// ------------------------------------------------------------------------
// Category Filtering (Projects & Writing index pages)
// ------------------------------------------------------------------------
document.querySelectorAll('[data-filter-group]').forEach((group) => {
  const targetSelector = group.dataset.filterGroup;
  const buttons = group.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll(targetSelector);

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter;
      buttons.forEach((b) => b.classList.toggle('active', b === btn));

      cards.forEach((card) => {
        const matches = category === 'all' || card.dataset.category === category;
        card.classList.toggle('hidden', !matches);
        if (matches) {
          card.classList.add('visible');
        }
      });
    });
  });
});

// ------------------------------------------------------------------------
// Unified Modal Controller (Case Studies & Interactive Resume)
// ------------------------------------------------------------------------
const modalBackdrop = document.getElementById('modal-backdrop');
const modalEyebrow = document.getElementById('modal-eyebrow');
const modalBody = document.getElementById('modal-body');
const modalCloseBtn = document.getElementById('modal-close');
let lastFocusedElement = null;

function openModal(eyebrow, htmlContent) {
  if (!modalBackdrop || !modalEyebrow || !modalBody || !modalCloseBtn) return;
  if (!modalBackdrop.classList.contains('open')) {
    lastFocusedElement = document.activeElement;
  }
  modalEyebrow.textContent = eyebrow;
  modalBody.innerHTML = htmlContent;
  modalBody.scrollTop = 0;
  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
  modalCloseBtn.focus();
}

function closeModal() {
  if (!modalBackdrop) return;
  modalBackdrop.classList.remove('open');
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

if (modalCloseBtn && modalBackdrop) {
  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
      closeModal();
    }
  });
}

// Project Case Study Modal
function openProjectModal(projectId) {
  const p = PROJECTS[projectId];
  if (!p) return;

  const archList = p.architecture.map((item) => `<li>${item}</li>`).join('');
  const stackList = p.stack.map((tech) => `<span class="skill-tag">${tech}</span>`).join('');
  const actionLinks = [];
  if (Array.isArray(p.links)) {
    p.links.forEach((link) => {
      actionLinks.push(
        `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="${link.primary ? 'btn-primary' : 'btn-secondary'}">${link.label} &nearr;</a>`
      );
    });
  }
  if (p.repoUrl) {
    actionLinks.push(
      `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">View on GitHub (${p.repoLabel}) &nearr;</a>`
    );
  }
  const repoBlock = actionLinks.length
    ? `<div class="mt-6 flex flex-wrap gap-2.5">${actionLinks.join('')}</div>`
    : '';

  let galleryBlock = '';
  if (Array.isArray(p.gallery) && p.gallery.length > 0) {
    const first = p.gallery[0];
    const thumbGridCols = p.gallery.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3 sm:grid-cols-5';
    const thumbs = p.gallery
      .map(
        (item, idx) => `
          <button
            type="button"
            class="modal-gallery-thumb${idx === 0 ? ' active' : ''}"
            data-gallery-idx="${idx}"
            aria-pressed="${idx === 0 ? 'true' : 'false'}"
          >
            <div class="w-full h-14 sm:h-16 overflow-hidden ${item.lightSurface ? 'bg-[#fcfcf8]' : 'bg-[#0a0c10]'} flex items-center justify-center p-1">
              <img src="${item.src}" alt="" class="w-full h-full object-contain" loading="lazy" />
            </div>
            <span class="px-2 py-1.5 font-mono text-[0.68rem] text-ink-muted leading-tight truncate w-full border-t border-line-subtle">${item.label}</span>
          </button>
        `
      )
      .join('');

    galleryBlock = `
      <div class="my-5" data-modal-gallery>
        <div class="modal-gallery-stage${first.lightSurface ? ' modal-gallery-stage-light' : ''}" id="modal-gallery-stage">
          <img
            id="modal-gallery-img"
            src="${first.src}"
            alt="${first.alt}"
            class="w-full max-h-[380px] object-contain mx-auto block"
          />
        </div>
        <div class="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
          <div class="font-mono text-xs text-ink font-medium" id="modal-gallery-title">${first.title}</div>
          <a
            id="modal-gallery-full"
            href="${first.src}"
            target="_blank"
            rel="noopener noreferrer"
            class="font-mono text-[0.72rem] text-brass hover:underline whitespace-nowrap"
          >Open full resolution &nearr;</a>
        </div>
        <p class="mt-1 mb-3 text-xs text-ink-muted leading-relaxed" id="modal-gallery-caption">${first.caption}</p>
        <div class="grid ${thumbGridCols} gap-2" role="group" aria-label="Project visuals">
          ${thumbs}
        </div>
      </div>
    `;
  }

  let diagramsBlock = '';
  if (Array.isArray(p.diagrams) && p.diagrams.length > 0) {
    const firstDiag = p.diagrams[0];
    const diagTabs = p.diagrams
      .map(
        (item, idx) => `
          <button
            type="button"
            class="filter-btn${idx === 0 ? ' active' : ''}"
            data-diag-idx="${idx}"
            aria-pressed="${idx === 0 ? 'true' : 'false'}"
          >${item.label}</button>
        `
      )
      .join('');

    diagramsBlock = `
      <div class="my-5 space-y-3" data-modal-diagrams>
        <div class="flex flex-wrap gap-1.5" role="group" aria-label="Architecture diagrams">
          ${diagTabs}
        </div>
        <div class="rounded-xl border border-line-subtle bg-canvas p-4" id="modal-diagram-stage">
          ${firstDiag.html}
        </div>
        <div class="px-1">
          <div class="font-mono text-xs text-ink font-medium" id="modal-diagram-title">${firstDiag.title}</div>
          <p class="mt-1 mb-0 text-xs text-ink-muted leading-relaxed" id="modal-diagram-caption">${firstDiag.caption}</p>
        </div>
      </div>
    `;
  }

  openModal(
    p.eyebrow,
    `
      <h2 class="font-display text-2xl sm:text-[1.7rem] font-semibold tracking-tight text-ink leading-tight mb-3" id="modal-title">${p.title}</h2>
      <p class="mb-3.5 text-ink-body">${p.summary}</p>
      ${diagramsBlock}
      ${galleryBlock}
      <div class="modal-section-heading">The Engineering Challenge</div>
      <p class="mb-3.5 text-ink-body">${p.challenge}</p>
      <div class="modal-section-heading">Architecture &amp; Execution</div>
      <ul class="list-disc pl-5 space-y-2.5 mb-3.5 text-ink-body">${archList}</ul>
      <div class="modal-section-heading">Impact &amp; Outcomes</div>
      <div class="modal-callout">${p.impact}</div>
      <div class="modal-section-heading">Technologies</div>
      <div class="flex flex-wrap gap-2">${stackList}</div>
      ${repoBlock}
    `
  );

  if (Array.isArray(p.diagrams) && p.diagrams.length > 0) {
    const diagStage = document.getElementById('modal-diagram-stage');
    const diagTitle = document.getElementById('modal-diagram-title');
    const diagCaption = document.getElementById('modal-diagram-caption');
    const diagBtns = modalBody.querySelectorAll('[data-diag-idx]');

    diagBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.diagIdx);
        const item = p.diagrams[idx];
        if (!item || !diagStage || !diagTitle || !diagCaption) return;
        diagStage.innerHTML = item.html;
        diagTitle.textContent = item.title;
        diagCaption.textContent = item.caption;
        diagBtns.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-pressed', String(isActive));
        });
      });
    });
  }

  if (Array.isArray(p.gallery) && p.gallery.length > 0) {
    const stage = document.getElementById('modal-gallery-stage');
    const imgEl = document.getElementById('modal-gallery-img');
    const titleEl = document.getElementById('modal-gallery-title');
    const captionEl = document.getElementById('modal-gallery-caption');
    const fullEl = document.getElementById('modal-gallery-full');
    const thumbBtns = modalBody.querySelectorAll('[data-gallery-idx]');

    thumbBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.galleryIdx);
        const item = p.gallery[idx];
        if (!item || !imgEl || !stage || !titleEl || !captionEl || !fullEl) return;

        imgEl.src = item.src;
        imgEl.alt = item.alt;
        stage.classList.toggle('modal-gallery-stage-light', Boolean(item.lightSurface));
        titleEl.textContent = item.title;
        captionEl.textContent = item.caption;
        fullEl.href = item.src;

        thumbBtns.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-pressed', String(isActive));
        });
      });
    });
  }
}

document.querySelectorAll('[data-project]').forEach((card) => {
  card.addEventListener('click', () => openProjectModal(card.dataset.project));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openProjectModal(card.dataset.project);
    }
  });
});

// Interactive Resume Modal (Available from every page)
function openResumeModal() {
  openModal(
    'Curriculum Vitae · Print Ready',
    `
      <div class="flex flex-col gap-5 text-ink-body">
        <div class="flex flex-wrap justify-between items-start gap-4 pb-4 border-b border-line-subtle">
          <div>
            <h2 class="resume-sheet-name font-display text-2xl font-semibold tracking-tight text-ink m-0" id="modal-title">Jonathan Samuel</h2>
            <p class="font-mono text-xs uppercase tracking-wider text-brass mt-1 mb-0">Principal Software Engineer · Applied AI</p>
          </div>
          <div class="font-mono text-xs text-ink-muted leading-relaxed sm:text-right">
            Austin, TX<br />
            jonathansamuel.dev · github.com/iconjone
          </div>
        </div>

        <div>
          <div class="modal-section-heading mt-0">Profile</div>
          <p class="mb-0">
            Tech lead and AI platform engineer building production AI systems at enterprise scale. Architect of Dell's agentic AI orchestration platform — from model routing and inference optimization to developer tooling. Background spanning firmware to cloud, building across the full stack from silicon to service.
          </p>
        </div>

        <div>
          <div class="modal-section-heading">Work Experience</div>
          <p class="mb-2 tabular-nums"><strong class="text-ink font-medium">Dell Technologies — Senior, Principal Software Engineer, Applied AI</strong> (2026–Present)</p>
          <ul class="list-disc pl-5 space-y-1.5 mb-3.5">
            <li>Tech Lead for Dell's Applied AI Platform — agentic AI orchestration powering Dell's AI-native product strategy.</li>
            <li>Architected custom agent harness for coding, board design, model routing, and workflows across supply chain, finance, legal, and engineering.</li>
            <li>Built reinforcement learning model routing system optimizing cost, latency, and response quality; led ML research &amp; eval infrastructure.</li>
          </ul>

          <p class="mt-3.5 mb-2 tabular-nums"><strong class="text-ink font-medium">Dell Technologies — Software Engineer 2, Gen AI</strong> (2023–2026)</p>
          <ul class="list-disc pl-5 space-y-1.5 mb-3.5">
            <li><strong class="text-ink font-medium">Dell Pro AI Studio:</strong> Tech lead for local LLM server with NPU acceleration; built BERT-based smart inference router; deployed Automated Serviceability (self-healing PCs) and Automated Developer (SCA remediation, feature generation).</li>
            <li><strong class="text-ink font-medium">Dell Trusted Device:</strong> Cloud/Client development &amp; led AI Trusted Profile (user anomaly detection).</li>
          </ul>

          <p class="mt-3.5 mb-2 tabular-nums"><strong class="text-ink font-medium">Rogo Fit — Founder</strong> (2022–2025)</p>
          <ul class="list-disc pl-5 space-y-1.5 mb-3.5">
            <li>Founded hardware startup — designed custom PCB, firmware, enclosure, and React Native mobile app for AI-powered fitness tracker; led team from prototype to product.</li>
          </ul>

          <p class="mt-3.5 mb-2 tabular-nums"><strong class="text-ink font-medium">Dell Technologies — Intern x3</strong> (2019–2022) &amp; <strong class="text-ink font-medium">TAMU Web Dev</strong> (2018–2022)</p>
          <ul class="list-disc pl-5 space-y-1.5">
            <li>UEFI (BIOS) automated fault-log RCA, secure BIOS messaging encryption, BitLocker HW/SW verification, and Texas A&amp;M University websites (C#, CSS, JS).</li>
          </ul>
        </div>

        <div>
          <div class="modal-section-heading">Patents, Awards &amp; Education</div>
          <ul class="list-disc pl-5 space-y-1.5 tabular-nums">
            <li><strong class="text-ink font-medium">Secure USB (2 Patents):</strong> Hardware firewall for USB HID injection attacks &amp; AI anomaly detection for data exfiltration prevention.</li>
            <li><strong class="text-ink font-medium">Level Ordering System (Patent):</strong> BIOS driver loading with golden hash validation.</li>
            <li><strong class="text-ink font-medium">20+ Patents Pending:</strong> Agentic harnesses, inference, and RL/environments.</li>
            <li><strong class="text-ink font-medium">Dell Nyx — Dell Hackathon Winner:</strong> Agentic AI Support Assistant.</li>
            <li><strong class="text-ink font-medium">Texas A&amp;M University (2018–2022):</strong> ESET (Embedded Systems), Minor in Cybersecurity.</li>
          </ul>
        </div>

        <div class="flex flex-wrap gap-2.5 pt-2">
          <button type="button" class="btn-primary" id="modal-print-resume">Print / Save as PDF</button>
        </div>
      </div>
    `
  );

  const printBtn = document.getElementById('modal-print-resume');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
}

document.querySelectorAll('[data-open-resume]').forEach((el) => {
  el.addEventListener('click', (e) => {
    if (el.tagName === 'A') e.preventDefault();
    closeMobileNav();
    openResumeModal();
  });
});

// ------------------------------------------------------------------------
// Copy Page URL Button (Standalone Essay Pages)
// ------------------------------------------------------------------------
document.querySelectorAll('[data-copy-url]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Ignore if clipboard blocked
    }
    const prev = btn.textContent;
    btn.textContent = 'Link copied';
    setTimeout(() => {
      btn.textContent = prev;
    }, 2000);
  });
});

// ------------------------------------------------------------------------
// Mobile Menu Drawer
// ------------------------------------------------------------------------
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');

function closeMobileNav() {
  if (!mobileNav || !mobileMenuBtn) return;
  mobileNav.classList.remove('open');
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
}

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    if (!link.hasAttribute('data-open-resume')) {
      link.addEventListener('click', closeMobileNav);
    }
  });
}

// ------------------------------------------------------------------------
// Clean Gallery Inline Zoom Lightbox (Home Gallery Shelf)
// ------------------------------------------------------------------------
const zoomOverlay = document.getElementById('zoom-overlay');
const zoomImg = document.getElementById('zoom-img');
const zoomTitle = document.getElementById('zoom-title');
const zoomCaption = document.getElementById('zoom-caption');
const zoomOpenCaseBtn = document.getElementById('zoom-open-case');
let activeZoomProject = '';

function closeZoom() {
  if (!zoomOverlay) return;
  zoomOverlay.classList.remove('open');
  document.body.style.overflow = '';
  activeZoomProject = '';
}

function openZoom(src, title, caption, projectId) {
  if (!zoomOverlay || !zoomImg || !src) return;
  zoomImg.src = src;
  zoomImg.alt = title || '';
  if (zoomTitle) zoomTitle.textContent = title || '';
  if (zoomCaption) zoomCaption.textContent = caption || '';
  activeZoomProject = projectId || '';
  if (zoomOpenCaseBtn) {
    zoomOpenCaseBtn.classList.toggle('hidden', !activeZoomProject);
  }
  zoomOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

if (zoomOverlay) {
  document.querySelectorAll('[data-zoom-src]').forEach((el) => {
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    const trigger = () => {
      openZoom(
        el.dataset.zoomSrc,
        el.dataset.zoomTitle,
        el.dataset.zoomCaption,
        el.dataset.zoomProject
      );
    };
    el.addEventListener('click', trigger);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger();
      }
    });
  });

  if (zoomOpenCaseBtn) {
    zoomOpenCaseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const target = activeZoomProject;
      closeZoom();
      if (target) openProjectModal(target);
    });
  }

  zoomOverlay.addEventListener('click', closeZoom);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && zoomOverlay.classList.contains('open')) {
      closeZoom();
    }
  });
}

// ------------------------------------------------------------------------
// Subtle Reveal & Gallery Pop-In Observers
// ------------------------------------------------------------------------
const revealEls = document.querySelectorAll('.reveal');
const revealPopEls = document.querySelectorAll('.reveal-pop');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
  );
  revealEls.forEach((el) => observer.observe(el));

  const popObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('is-visible'), idx * 55);
          popObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealPopEls.forEach((el) => popObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
  revealPopEls.forEach((el) => el.classList.add('is-visible'));
}
