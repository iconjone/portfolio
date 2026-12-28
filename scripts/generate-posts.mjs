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
        <span class="font-mono text-xs uppercase tracking-wider text-ink-subtle">&larr; Previous</span>
        <span class="font-display font-semibold text-ink leading-snug">${prevPost.title}</span>
      </a>`
    : '<div></div>';

  const nextBlock = nextPost
    ? `<a href="/writing/${nextPost.slug}/" class="surface-card-interactive rounded-xl p-5 flex flex-col gap-1.5 sm:text-right">
        <span class="font-mono text-xs uppercase tracking-wider text-ink-subtle">Next &rarr;</span>
        <span class="font-display font-semibold text-ink leading-snug">${nextPost.title}</span>
      </a>`
    : '<div></div>';

  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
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
    href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%2312151c' stroke='%23e0a958' stroke-width='3'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' fill='%23e0a958' font-family='monospace' font-size='26' font-weight='700'%3EJS%3C/text%3E%3C/svg%3E"
  />
  <script>
    (() => {
      try {
        const mode = localStorage.getItem('js-portfolio-theme') || 'dark';
        const resolved = mode === 'auto'
          ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
          : (mode === 'light' ? 'light' : 'dark');
        document.documentElement.dataset.theme = resolved;
        document.documentElement.dataset.themeMode = mode;
        document.documentElement.style.colorScheme = resolved;
      } catch {}
    })();
  </script>
</head>
<body>
  <header class="site-header sticky top-0 z-50 h-[72px]" id="site-header">
    <div class="max-w-[1180px] mx-auto px-5 md:px-7 h-full flex items-center justify-between gap-4">
      <a href="/" class="font-display font-semibold text-base tracking-tight text-ink rounded-md" aria-label="Jonathan Samuel Home">
        Jonathan Samuel
      </a>

      <nav aria-label="Primary navigation" class="hidden md:block">
        <ul class="flex items-center gap-1 list-none m-0 p-0" id="desktop-nav">
          <li><a href="/" class="nav-link">Home</a></li>
          <li><a href="/projects/" class="nav-link">Projects</a></li>
          <li><a href="/experience/" class="nav-link">Experience</a></li>
          <li><a href="/writing/" class="nav-link active" aria-current="page">Writing</a></li>
          <li><a href="/contact/" class="nav-link">Contact</a></li>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <button type="button" class="theme-toggle theme-toggle-trigger" id="theme-toggle-nav" aria-label="Toggle color theme">
          <span class="theme-icon" aria-hidden="true"></span>
          <span class="theme-label hidden sm:inline">Dark</span>
        </button>

        <button type="button" class="btn-secondary hidden md:inline-flex" data-open-resume>
          <span>Resume</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
        </button>

        <button type="button" class="btn-icon md:hidden" id="mobile-menu-btn" aria-label="Toggle menu" aria-expanded="false" aria-controls="mobile-nav">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
    <ul class="list-none m-0 p-0 flex flex-col gap-1">
      <li><a href="/" class="block px-3 py-3 rounded-lg text-ink-muted hover:text-ink font-medium">Home</a></li>
      <li><a href="/projects/" class="block px-3 py-3 rounded-lg text-ink-muted hover:text-ink font-medium">Projects</a></li>
      <li><a href="/experience/" class="block px-3 py-3 rounded-lg text-ink-muted hover:text-ink font-medium">Experience</a></li>
      <li><a href="/writing/" class="block px-3 py-3 rounded-lg text-brass font-medium">Writing</a></li>
      <li><a href="/contact/" class="block px-3 py-3 rounded-lg text-ink-muted hover:text-ink font-medium">Contact</a></li>
      <li><a href="#" data-open-resume class="block px-3 py-3 rounded-lg text-ink-muted hover:text-ink font-medium">View Resume</a></li>
    </ul>
  </div>

  <main id="top" class="py-14 md:py-20">
    <div class="max-w-[780px] mx-auto px-5 md:px-7">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-8">
        <a href="/writing/" class="font-mono text-xs uppercase tracking-[0.1em] text-ink-muted hover:text-brass transition-colors">&larr; All Writing</a>
        <button type="button" class="btn-ghost" data-copy-url>Copy link</button>
      </div>

      <header class="pb-8 mb-8 border-b border-line-subtle">
        <div class="font-mono text-xs uppercase tracking-[0.1em] text-brass mb-3 tabular-nums">
          ${post.category} · ${post.date} · ${post.readTime}
        </div>
        <h1 class="m-0 font-display text-[clamp(2rem,4.2vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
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
    </div>
  </main>

  <footer class="site-footer border-t border-line-subtle py-9 text-ink-subtle text-sm tabular-nums">
    <div class="max-w-[1180px] mx-auto px-5 md:px-7 flex flex-wrap items-center justify-between gap-4">
      <span>&copy; 2026 Jonathan Samuel · Austin, TX</span>
      <div class="flex items-center gap-5">
        <a href="https://github.com/iconjone" target="_blank" rel="noopener noreferrer" class="hover:text-ink transition-colors">GitHub</a>
        <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" class="hover:text-ink transition-colors">LinkedIn</a>
        <a href="https://x.com/currycing" target="_blank" rel="noopener noreferrer" class="hover:text-ink transition-colors">X</a>
        <a href="#top" class="hover:text-ink transition-colors">Back to top &uarr;</a>
      </div>
    </div>
  </footer>

  <div class="modal-backdrop" id="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <div class="modal-dialog">
      <div class="modal-header px-6 py-5 border-b border-line-subtle flex items-center justify-between gap-4">
        <span class="font-mono text-xs tracking-[0.1em] uppercase text-brass" id="modal-eyebrow">Details</span>
        <button type="button" class="btn-icon w-9 h-9" id="modal-close" aria-label="Close modal">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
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
