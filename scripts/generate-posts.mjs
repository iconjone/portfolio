import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { POSTS } from '../src/posts.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

const orderedSlugs = Object.keys(POSTS);

function escapeAttr(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function renderPostPage(post, prevPost, nextPost) {
  const canonicalUrl = `https://jonathansamuel.dev/writing/${post.slug}/`;
  const titleAttr = escapeAttr(`${post.title} — Jonathan Samuel`);
  const descAttr = escapeAttr(post.excerpt);

  const prevBlock = prevPost
    ? `<a href="/writing/${prevPost.slug}/" class="surface-card-interactive rounded-xl p-5 flex flex-col gap-1.5">
        <span class="font-mono text-xs uppercase tracking-wider text-ink-muted">&larr; Previous</span>
        <span class="font-display font-semibold text-ink leading-snug">${prevPost.title}</span>
      </a>`
    : '<div></div>';

  const nextBlock = nextPost
    ? `<a href="/writing/${nextPost.slug}/" class="surface-card-interactive rounded-xl p-5 flex flex-col gap-1.5 sm:text-right">
        <span class="font-mono text-xs uppercase tracking-wider text-ink-muted">Next &rarr;</span>
        <span class="font-display font-semibold text-ink leading-snug">${nextPost.title}</span>
      </a>`
    : '<div></div>';

  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${titleAttr}</title>
  <meta name="description" content="${descAttr}" />
  <meta property="og:title" content="${titleAttr}" />
  <meta property="og:description" content="${descAttr}" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="${canonicalUrl}" />
  <link
    rel="icon"
    type="image/svg+xml"
    href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%2309090b'/%3E%3Ccircle cx='32' cy='32' r='12' fill='%232563eb'/%3E%3C/svg%3E"
  />
  <script>
    (() => {
      try {
        const mode = localStorage.getItem('js-portfolio-theme-v3') || 'auto';
        const resolved = mode === 'dark'
          ? 'dark'
          : (mode === 'light' ? 'light' : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
        document.documentElement.dataset.theme = resolved;
        document.documentElement.dataset.themeMode = mode;
        document.documentElement.style.colorScheme = resolved;
      } catch {}
    })();
  </script>
</head>
<body>
  <header class="site-header sticky top-0 z-40 h-16" id="site-header">
    <div class="max-w-[1160px] mx-auto px-6 md:px-10 h-full flex items-center justify-between gap-4">
      <a href="/" class="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-ink" aria-label="Jonathan Samuel Home">
        <span class="w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true"></span>
        <span>Jonathan Samuel</span>
      </a>

      <nav aria-label="Primary navigation" class="hidden md:flex items-center gap-7">
        <a href="/" class="nav-link">Home</a>
        <a href="/projects/" class="nav-link">Projects</a>
        <a href="/experience/" class="nav-link">Experience</a>
        <a href="/writing/" class="nav-link active" aria-current="page">Writing</a>
        <a href="/contact/" class="nav-link">Contact</a>
      </nav>

      <div class="flex items-center gap-2.5">
        <button type="button" class="theme-toggle theme-toggle-trigger" id="theme-toggle-nav" aria-label="Theme: Auto (click to switch)">
          <span class="theme-label">Auto</span>
        </button>

        <button type="button" class="btn-ink hidden md:inline-flex" data-open-resume>
          Resume
        </button>

        <button type="button" class="btn-icon md:hidden" id="mobile-menu-btn" aria-label="Toggle menu" aria-expanded="false" aria-controls="mobile-nav">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
    <ul class="list-none m-0 p-0 flex flex-col gap-1">
      <li><a href="/" class="block px-3 py-2.5 rounded-lg text-ink-muted hover:text-ink font-medium text-sm">Home</a></li>
      <li><a href="/projects/" class="block px-3 py-2.5 rounded-lg text-ink-muted hover:text-ink font-medium text-sm">Projects</a></li>
      <li><a href="/experience/" class="block px-3 py-2.5 rounded-lg text-ink-muted hover:text-ink font-medium text-sm">Experience</a></li>
      <li><a href="/writing/" class="block px-3 py-2.5 rounded-lg text-primary font-semibold text-sm">Writing</a></li>
      <li><a href="/contact/" class="block px-3 py-2.5 rounded-lg text-ink-muted hover:text-ink font-medium text-sm">Contact</a></li>
      <li><a href="#" data-open-resume class="block px-3 py-2.5 rounded-lg text-ink-muted hover:text-ink font-medium text-sm">View Resume</a></li>
    </ul>
  </div>

  <main id="top" class="max-w-[760px] w-full mx-auto px-6 md:px-10 py-14 flex-1">
    <div class="flex flex-wrap items-center justify-between gap-3 mb-8">
      <a href="/writing/" class="font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-primary transition-colors">&larr; All Writing</a>
      <button type="button" class="btn-ghost" data-copy-url>Copy link</button>
    </div>

    <header class="pb-8 mb-8 border-b border-line-subtle">
      <div class="font-mono text-xs uppercase tracking-wider text-primary font-medium mb-3 tabular-nums">
        ${post.category} · ${post.date} · ${post.readTime}
      </div>
      <h1 class="m-0 font-display text-[clamp(2rem,4vw,2.85rem)] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
        ${post.title}
      </h1>
      <p class="mt-4 mb-0 text-[1.06rem] text-ink-muted leading-relaxed">
        ${post.excerpt}
      </p>
    </header>

    <article class="prose-article">
      ${post.html}
    </article>

    <nav class="mt-14 pt-8 border-t border-line-subtle grid grid-cols-1 sm:grid-cols-2 gap-4" aria-label="More essays">
      ${prevBlock}
      ${nextBlock}
    </nav>
  </main>

  <footer class="site-footer border-t border-line-subtle">
    <div class="max-w-[1160px] mx-auto px-6 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-ink-muted tabular-nums">
      <span>&copy; 2026 Jonathan Samuel · Austin, TX</span>
      <div class="flex items-center gap-5">
        <a href="https://github.com/iconjone" target="_blank" rel="noopener noreferrer" class="hover:text-ink transition-colors">GitHub</a>
        <a href="https://www.linkedin.com/in/jonathanotsamuel" target="_blank" rel="noopener noreferrer" class="hover:text-ink transition-colors">LinkedIn</a>
        <a href="https://x.com/currycing" target="_blank" rel="noopener noreferrer" class="hover:text-ink transition-colors">X</a>
        <a href="#top" class="hover:text-ink transition-colors">Back to top &uarr;</a>
      </div>
    </div>
  </footer>

  <div class="modal-backdrop" id="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <div class="modal-dialog">
      <div class="modal-header px-6 py-4 border-b border-line-subtle flex items-center justify-between gap-4">
        <span class="font-mono text-xs tracking-wider uppercase text-primary" id="modal-eyebrow">Details</span>
        <button type="button" class="btn-icon" id="modal-close" aria-label="Close modal">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <div class="modal-body p-6 sm:p-8 overflow-y-auto text-ink-body leading-relaxed" id="modal-body"></div>
    </div>
  </div>

  <script type="module" src="/src/main.js"></script>
</body>
</html>
`;
}

for (let i = 0; i < orderedSlugs.length; i++) {
  const slug = orderedSlugs[i];
  const post = POSTS[slug];
  const prevPost = i > 0 ? POSTS[orderedSlugs[i - 1]] : null;
  const nextPost = i < orderedSlugs.length - 1 ? POSTS[orderedSlugs[i + 1]] : null;
  const dir = resolve(rootDir, 'writing', slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, 'index.html'), renderPostPage(post, prevPost, nextPost), 'utf8');
}

console.log(`Generated ${orderedSlugs.length} standalone essay pages in writing/<slug>/index.html`);
