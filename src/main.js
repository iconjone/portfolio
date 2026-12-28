import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import './style.css';

// ------------------------------------------------------------------------
// Theme Controller (Dark | Light | Auto, Zero-Flash Synced with <head>)
// ------------------------------------------------------------------------
const THEME_KEY = 'js-portfolio-theme';
const THEME_MODES = ['dark', 'light', 'auto'];
const mediaDark = window.matchMedia('(prefers-color-scheme: dark)');

function getStoredThemeMode() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (THEME_MODES.includes(saved)) return saved;
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'dark';
}

function resolveTheme(mode) {
  if (mode === 'auto') return mediaDark.matches ? 'dark' : 'light';
  return mode;
}

const THEME_ICONS = {
  dark: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  light: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  auto: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
};

const THEME_LABELS = { dark: 'Dark', light: 'Light', auto: 'Auto' };

function applyTheme(mode) {
  const resolved = resolveTheme(mode);
  document.documentElement.dataset.theme = resolved;
  document.documentElement.dataset.themeMode = mode;
  document.documentElement.style.colorScheme = resolved;

  document.querySelectorAll('.theme-toggle-trigger').forEach((btn) => {
    const iconSlot = btn.querySelector('.theme-icon');
    const labelSlot = btn.querySelector('.theme-label');
    if (iconSlot) iconSlot.innerHTML = THEME_ICONS[mode];
    if (labelSlot) labelSlot.textContent = THEME_LABELS[mode];
    btn.setAttribute('aria-label', `Theme: ${THEME_LABELS[mode]} (click to switch)`);
    btn.setAttribute('title', `Theme: ${THEME_LABELS[mode]} · click to switch`);
  });
}

let currentThemeMode = getStoredThemeMode();
applyTheme(currentThemeMode);

document.querySelectorAll('.theme-toggle-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextIndex = (THEME_MODES.indexOf(currentThemeMode) + 1) % THEME_MODES.length;
    currentThemeMode = THEME_MODES[nextIndex];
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
// Data: Interactive Silicon-to-Service Architecture Layers
// ------------------------------------------------------------------------
const STACK_LAYERS = {
  agents: {
    label: 'Applied AI Platform · Dell Technologies (2026–Present)',
    text: "Architected Dell's enterprise agentic orchestration platform — structured multi-stage execution harnesses (Discovery → Plan → Execute → Verify), isolated container/Kubernetes worker sandboxes, RL-driven model routing, and automated benchmark evaluation infrastructure.",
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
// Data: Project Case Studies (Deepened, Public-Safe Architecture)
// ------------------------------------------------------------------------
const PROJECTS = {
  'applied-ai-platform': {
    eyebrow: 'Enterprise AI Architecture · Dell Technologies · 2026–Present',
    title: 'Applied AI Orchestration Platform',
    summary:
      "Tech Lead and architect of Dell's enterprise agentic AI orchestration platform — a multi-surface control plane and execution harness powering autonomous workflows across software engineering, board design, supply chain, finance, and legal.",
    challenge:
      'Enterprise agentic AI fails when teams rely on brittle single-loop prompt scripts with static model bindings and shared mutable hosts. Running autonomous engineering and operational jobs safely at scale requires deterministic phase transitions, isolated execution sandboxes, real-time streaming telemetry, adaptive model routing, and reproducible evaluations.',
    architecture: [
      '<strong>Structured Agent Execution Harness:</strong> Designed an explicit multi-stage runtime (<em>Discovery → Planning → Execution → Verification</em>, plus persistent <em>Orchestrate</em> delegation for hierarchical sub-jobs) with parallel tool calls, context compression, repetition loop-breakers, guided human-in-the-loop pauses, and automatic telemetry secret redaction.',
      '<strong>Sandboxed Multi-Runtime Workers:</strong> Built a unified control plane dispatching jobs over persistent WebSocket streams to isolated execution runtimes — spanning native local harnesses, containerized workers, and ephemeral Kubernetes job pods backed by durable per-job persistent workspaces and lifecycle snapshotting.',
      '<strong>RL-Driven Model Routing &amp; Multi-Provider Layer:</strong> Built a reinforcement learning model routing policy across frontier reasoning models, domain-specialized endpoints, and local models to jointly optimize cost, latency, and task accuracy — complete with streaming, fallbacks, prompt caching, and native tool calling.',
      '<strong>Multi-Surface &amp; Open Protocol Reach:</strong> Exposed a single backend across Web, Mobile, CLI, desktop IDE, chat bots, and open agent protocols (ACP / A2A), paired with automated terminal-benchmark evaluation harnesses for continuous regression testing.'
    ],
    impact:
      'Established Dell’s production backbone for autonomous enterprise AI workflows across engineering and business units, driving a broad portfolio of 20+ pending patent filings across agentic harnesses, inference optimization, and RL environments.',
    stack: ['Agent Harnesses', 'RL Model Routing', 'Kubernetes Sandboxes', 'ACP / A2A Protocols', 'ML Evals', 'Python', 'C# / .NET', 'Go', 'Docker', 'PostgreSQL']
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
  'rogo-fit': {
    eyebrow: 'Hardware Startup · Founder · 2022–2025',
    title: 'Rogo Fit — AI-Powered Fitness Tracker',
    summary:
      'Founded a hardware startup from scratch — owning custom PCB design, embedded firmware, mechanical enclosure iteration, mobile software, and cross-functional team leadership.',
    challenge:
      'Building a physical AI-enabled wearable requires tight vertical integration: power-constrained embedded sensing, reliable wireless synchronization, ergonomic industrial design, and an intuitive mobile companion app.',
    architecture: [
      'Designed custom PCB layouts and schematic architectures tailored for compact wearable form factors and sensor fidelity.',
      'Developed low-level embedded firmware for sensor acquisition, power management, and wireless telemetry streaming.',
      'Built the companion React Native mobile application to surface real-time AI-driven workout insights.',
      'Led a multidisciplinary team of engineers, industrial designers, and marketers through prototyping, user testing, and go-to-market execution.'
    ],
    impact:
      'Took an original hardware concept end-to-end from blank schematic to functioning wearable product and mobile ecosystem.',
    stack: ['PCB Design', 'Embedded C/C++', 'Firmware', 'Enclosure Prototyping', 'React Native', 'AI Telemetry']
  },
  'dell-nyx': {
    eyebrow: 'Dell Hackathon Winner · Agentic AI',
    title: 'Dell Nyx — Agentic AI Support Assistant',
    summary:
      'Hackathon-winning autonomous agentic AI support assistant designed to diagnose system issues and guide or execute remediation autonomously.',
    challenge:
      'Traditional IT and customer support relies on slow manual log collection and multi-step escalation trees. Nyx was built to show how structured agentic tool use can collapse time-to-resolution.',
    architecture: [
      'Combined structured diagnostic tool invocation with multi-step LLM reasoning to interpret client telemetry and fault logs.',
      'Designed safe, verifiable action execution flows allowing the assistant to isolate root causes and propose or execute targeted remediation.',
      'Built a clean operator interface highlighting reasoning steps and confidence checkpoints.'
    ],
    impact:
      'Awarded Dell Hackathon Winner and directly influenced subsequent enterprise agentic serviceability initiatives.',
    stack: ['AI Agents', 'LLM Tool Calling', 'Diagnostics', 'Python', 'Node.js']
  },
  'zoom-utils': {
    eyebrow: 'Consumer Software · Browser Extension · 10,000+ Users',
    title: 'Zoom Utils (ZoomUtils.com)',
    summary:
      'A lightweight browser extension built during COVID-19 to eliminate repetitive friction joining scheduled Zoom classes and meetings.',
    challenge:
      'When universities and schools abruptly shifted online, students juggled dozens of scattered meeting links, passcodes, and schedules across LMS portals every day.',
    architecture: [
      'Built a fast, privacy-respecting browser extension that organized recurring class schedules with one-click launching and streamlined Zoom web redirects.',
      'Iterated rapidly on user feedback to keep onboarding instantaneous and overhead near zero.'
    ],
    impact:
      'Grew organically to 10,000+ active users across students and educators during peak remote learning.',
    repoUrl: 'https://github.com/iconjone/ZoomUtils',
    repoLabel: 'iconjone/ZoomUtils',
    stack: ['JavaScript', 'Browser Extension APIs', 'HTML / CSS', 'Product Distribution']
  },
  'vibin-capstone': {
    eyebrow: 'Texas A&M ESET Capstone · Embedded Hardware',
    title: 'Vibin — Tactile Haptic Audio Chair',
    summary:
      'End-to-end embedded hardware and software system embedding acoustic transducers into seating to convert low-frequency audio into physical vibrations.',
    challenge:
      'Delivering synchronized, responsive haptic immersion from arbitrary audio sources requires clean low-frequency isolation, impedance-matched amplification, and thoughtful mechanical coupling into furniture.',
    architecture: [
      'Engineered the hardware signal path and embedded control software to isolate low-frequency bands and drive chair-mounted tactile transducers.',
      'Integrated mechanical mounting and thermal/power considerations to sustain clear haptic response without audible rattle.'
    ],
    impact:
      'Delivered a complete, functional electro-mechanical tactile audio chair as a Texas A&M Embedded Systems Engineering Technology capstone.',
    repoUrl: 'https://github.com/iconjone/Vibin',
    repoLabel: 'iconjone/Vibin',
    stack: ['Embedded Systems', 'Audio DSP', 'Transducers', 'Hardware Integration', 'C/C++']
  }
};

// ------------------------------------------------------------------------
// Data: Technical Notes / Writing
// ------------------------------------------------------------------------
const NOTES = {
  'rl-routing': {
    eyebrow: 'Engineering Note · Agentic Systems · 6 min read',
    title: 'Why Static Routing Fails: RL-Driven Model Selection in Enterprise Agents',
    callout:
      'The highest-leverage optimization in production agentic platforms is rarely a better prompt — it is structuring the harness into explicit phases and routing each step to the smallest model capable of succeeding.',
    paragraphs: [
      'When teams move an autonomous agent from prototype to enterprise scale, cost, reliability, and latency curves quickly dominate. Sending every file discovery step, schema lookup, or lint check to a frontier reasoning model burns budget and stretches P95 latency into tens of seconds — while an unconstrained loop without repetition breakers or context compression quietly stalls.',
      'Structuring the harness into explicit lifecycle phases — Discovery, Planning, Execution, and Verification — gives both humans and routing policies crisp state boundaries. Early supervised classifiers (like BERT routers) work well for single-turn dispatch, as we proved in on-device inference, but multi-turn agent trajectories compound early mistakes across shifting tool ecosystems.',
      'Framing model routing as a reinforcement learning problem changes the equation. Instead of predicting static labels, the router learns a policy over phase, task complexity, context length, and trajectory outcomes. Every verified build, passing test suite, or accepted PR supplies concrete reward signal.',
      'Combined with isolated sandbox execution (containers or ephemeral Kubernetes pods with durable workspace snapshots) and automated benchmark evals, RL routing turns model selection into a continuously self-tuning layer — reserving frontier intelligence for architectural planning while offloading high-frequency execution steps to fast, cost-efficient, or local NPU models.'
    ]
  },
  'npu-inference': {
    eyebrow: 'Engineering Note · Edge AI · 7 min read',
    title: 'Local LLM Inference on NPU Silicon: Architecture Notes from the Edge',
    callout:
      'On-device AI flips the cloud mental model: compute is free once shipped, privacy is default, and memory bandwidth becomes your primary architectural constraint.',
    paragraphs: [
      'Shipping a local LLM server with NPU acceleration inside Dell Pro AI Studio forced a return to fundamentals. In the datacenter, you scale horizontally around latency spikes. On a user laptop, you share thermals, RAM, and battery with the rest of the operating system.',
      'Three architectural patterns made the biggest difference in production: first, treating quantization and KV-cache footprint as first-class design metrics rather than afterthoughts; second, introducing a lightweight BERT-based routing tier in front of generation so trivial or out-of-domain requests never spin up heavy weights unnecessarily; and third, designing clean OpenAI-compatible local serving interfaces so enterprise agent frameworks can swap seamlessly between local NPU execution and cloud endpoints.',
      'As NPU silicon matures, hybrid execution — sensitive context and fast sub-tasks locally, complex synthesis in the cloud — is rapidly becoming the standard topology for enterprise AI software.'
    ]
  },
  'silicon-to-service': {
    eyebrow: 'Engineering Note · Hardware & Systems · 5 min read',
    title: 'From Custom PCB to Production Cloud: Why Hardware Thinking Improves AI',
    callout:
      'When a bug in firmware bricks a board or a PCB spin costs three weeks, you learn to design systems with clear failure boundaries, deterministic verification, and minimal bloat.',
    paragraphs: [
      'My path into Principal AI architecture started in UEFI/BIOS firmware, hardware security, and designing a custom wearable PCB for Rogo Fit. At first glance, laying out copper traces and validating BIOS golden hashes feels worlds apart from orchestrating autonomous AI agents.',
      'In practice, the mental models transfer directly. Hardware engineering teaches you to respect physical budgets — watts, milliseconds, bytes — and to assume components will fail unpredictably unless explicitly guarded.',
      'Modern agentic AI systems suffer from the exact same failure modes as early distributed hardware: non-deterministic peripherals (LLMs), noisy telemetry, and cascading retries. Applying hardware discipline — strict interface contracts, sandboxed execution boundaries, automated fault-log root-cause analysis, and end-to-end eval harnesses — is what turns impressive AI demos into dependable production infrastructure.'
    ]
  }
};

// ------------------------------------------------------------------------
// Interactive Stack Explorer (Hero)
// ------------------------------------------------------------------------
const stackButtons = document.querySelectorAll('.stack-layer-btn');
const stackLabel = document.getElementById('stack-detail-label');
const stackText = document.getElementById('stack-detail-text');
const stackChips = document.getElementById('stack-detail-chips');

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

// ------------------------------------------------------------------------
// Project Category Filtering
// ------------------------------------------------------------------------
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const category = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle('active', b === btn));

    projectCards.forEach((card) => {
      const matches = category === 'all' || card.dataset.category === category;
      card.classList.toggle('hidden', !matches);
      if (matches) {
        card.classList.add('visible');
      }
    });
  });
});

// ------------------------------------------------------------------------
// Unified Modal Controller
// ------------------------------------------------------------------------
const modalBackdrop = document.getElementById('modal-backdrop');
const modalEyebrow = document.getElementById('modal-eyebrow');
const modalBody = document.getElementById('modal-body');
const modalCloseBtn = document.getElementById('modal-close');
let lastFocusedElement = null;

function openModal(eyebrow, htmlContent) {
  lastFocusedElement = document.activeElement;
  modalEyebrow.textContent = eyebrow;
  modalBody.innerHTML = htmlContent;
  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
  modalCloseBtn.focus();
}

function closeModal() {
  modalBackdrop.classList.remove('open');
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

modalCloseBtn.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
    closeModal();
  }
});

// Project Case Study Modal
function openProjectModal(projectId) {
  const p = PROJECTS[projectId];
  if (!p) return;

  const archList = p.architecture.map((item) => `<li>${item}</li>`).join('');
  const stackList = p.stack.map((tech) => `<span class="skill-tag">${tech}</span>`).join('');
  const repoBlock = p.repoUrl
    ? `<div class="mt-6"><a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">View on GitHub (${p.repoLabel}) &nearr;</a></div>`
    : '';

  openModal(
    p.eyebrow,
    `
      <h2 class="font-display text-2xl sm:text-[1.7rem] font-semibold tracking-tight text-ink leading-tight mb-3" id="modal-title">${p.title}</h2>
      <p class="mb-3.5 text-ink-body">${p.summary}</p>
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
}

projectCards.forEach((card) => {
  card.addEventListener('click', () => openProjectModal(card.dataset.project));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openProjectModal(card.dataset.project);
    }
  });
});

// Technical Note Reader Modal
const noteCards = document.querySelectorAll('.note-card');

function openNoteModal(noteId) {
  const n = NOTES[noteId];
  if (!n) return;

  const bodyParagraphs = n.paragraphs.map((para) => `<p class="mb-3.5 text-ink-body">${para}</p>`).join('');
  openModal(
    n.eyebrow,
    `
      <h2 class="font-display text-2xl sm:text-[1.7rem] font-semibold tracking-tight text-ink leading-tight mb-3" id="modal-title">${n.title}</h2>
      <div class="modal-callout">${n.callout}</div>
      ${bodyParagraphs}
    `
  );
}

noteCards.forEach((card) => {
  card.addEventListener('click', () => openNoteModal(card.dataset.note));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openNoteModal(card.dataset.note);
    }
  });
});

// Interactive Resume Modal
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

['open-resume-nav', 'open-resume-hero', 'open-resume-sidebar'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', openResumeModal);
});

const mobileResumeBtn = document.getElementById('open-resume-mobile');
if (mobileResumeBtn) {
  mobileResumeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    closeMobileNav();
    openResumeModal();
  });
}

// ------------------------------------------------------------------------
// Mobile Menu Drawer
// ------------------------------------------------------------------------
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');

function closeMobileNav() {
  mobileNav.classList.remove('open');
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
}

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mobileNav.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', closeMobileNav);
  });
}

// ------------------------------------------------------------------------
// Toast Notification Utility
// ------------------------------------------------------------------------
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

// ------------------------------------------------------------------------
// Contact Form Validation & Interactive Submission
// ------------------------------------------------------------------------
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      formStatus.style.color = 'var(--accent-err)';
      formStatus.textContent = 'Please complete your name, email, and message.';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.style.color = 'var(--accent-err)';
      formStatus.textContent = 'Please enter a valid email address.';
      return;
    }

    formStatus.style.color = 'var(--accent-ok)';
    formStatus.textContent = 'Thanks for reaching out — your message has been noted.';
    showToast('Message received — thanks for reaching out');
    contactForm.reset();
  });
}

// ------------------------------------------------------------------------
// Scroll-Spy Navigation & Subtle Reveal Observer
// ------------------------------------------------------------------------
const navLinks = document.querySelectorAll('#desktop-nav a[href^="#"]');
const sections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

function updateActiveNav() {
  const scrollPos = window.scrollY + 140;
  let currentId = '';
  for (const sec of sections) {
    if (sec.offsetTop <= scrollPos) {
      currentId = sec.id;
    }
  }
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

const revealEls = document.querySelectorAll('.reveal');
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
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}
