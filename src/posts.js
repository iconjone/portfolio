/* ==========================================================================
   Jonathan Samuel — Curated Engineering Essays
   Public-safe editions preserving original voice, code snippets, & SVG charts.
   ========================================================================== */

export const POSTS = {
  'renting-skis': {
    slug: 'renting-skis',
    category: 'Context & Algorithms',
    date: 'Nov 2026',
    readTime: '4 min read',
    eyebrow: 'Writing · Context & Algorithms · Nov 2026 · 4 min read',
    title: 'Renting vs. Buying Skis: How Our Agents Decide When to Forget',
    excerpt:
      'Framing agent context pruning as the classic Ski Rental online algorithm — trading prompt-cache rewrites against per-turn re-reads for a 2x worst-case guarantee with zero magic thresholds.',
    html: `
      <h3>When do you clean up?</h3>
      <p>Every time one of our agents takes a turn, it re-sends the entire conversation to the LLM. A big chunk of that conversation is stale tool output, like file reads from 40 turns ago that the agent will probably never look at again. We can clear it out, which we call pruning, but it isn't free. Pruning changes the start of the prompt, which busts the prompt cache, so the next request pays a one-time rewrite cost.</p>
      <p class="article-note"><em>I wrote more about our pruning strategy <a href="#writing/we-messed-up" data-open-note="we-messed-up">here</a>.</em></p>
      <p>That makes pruning a bet. It pays off only if the job keeps running long enough afterward to earn back the rewrite cost. And we can't know that, because the model decides when it's done. A job might wrap up in 3 turns or grind on for 100. Prune too early and we paid the rewrite for nothing. Prune too late and we burned money re-reading junk every turn.</p>
      <p>The tempting fix is a threshold, like "prune once the prompt hits 85k tokens". But a threshold is just a hidden guess about how long the job will run. It works until it doesn't.</p>

      <h3>Enter the ski rental problem</h3>
      <p>Computer scientists have a name for this kind of decision, and it comes with a clean answer. <a href="https://en.wikipedia.org/wiki/Ski_rental_problem" target="_blank" rel="noopener noreferrer">The Wikipedia article</a> is a good write-up. Picture yourself at a ski resort. You don't know how many days you'll ski. Maybe your knee gives out on day two, or maybe you fall in love and stay all season. Renting costs $50 a day. Buying costs $500.</p>
      <ul>
        <li>If you knew you'd ski 30 days, you'd buy on day one.</li>
        <li>If you knew you'd ski 2 days, you'd rent.</li>
        <li>But you don't know, and that's the whole problem.</li>
      </ul>
      <div class="modal-callout">
        The solution is almost suspiciously simple: <strong>rent until you've spent as much on rentals as the skis would have cost, then buy.</strong>
      </div>
      <p>Here's why it works. If you quit early, you only ever paid rent, which was the right call for a short trip. If you keep going, the most you can waste is about one extra purchase price. So you never pay more than <strong>2x what someone with a crystal ball would have paid</strong>. This is a proven result, and no strategy that can't see the future can guarantee better. You don't need a forecast or any tuning.</p>

      <h3>Applying it to agent context</h3>
      <p>Once we saw our problem this way, the mapping was clean:</p>
      <div class="article-table-wrap">
        <table>
          <thead>
            <tr>
              <th>At the ski shop</th>
              <th>In our agents</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Rent skis each day</td>
              <td>Keep the stale tool output and re-read it from cache every turn</td>
            </tr>
            <tr>
              <td>Buy skis</td>
              <td>Prune it. Pay the one-time cache rewrite, then the re-reads stop</td>
            </tr>
            <tr>
              <td>How many days will I ski?</td>
              <td>How many turns does the job have left?</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>So the agent keeps a running tally of the "rent" it has paid on prunable tokens. The moment that tally reaches the cost of the cache rewrite, it prunes. All the costs come from the real cache read and write price ratios, so there are no magic numbers to tune. If the pricing changes, the behavior adapts on its own.</p>
      <p>We added two practical overrides on top:</p>
      <ol>
        <li><strong>Prune immediately if it avoids a summarization.</strong> A summarizer call is a full-price LLM pass plus its own cache rewrite, so avoiding one always wins.</li>
        <li><strong>Skip the prune if summarization will fire first.</strong> Summarization rewrites history anyway, so a prune that can't pay back in time is wasted.</li>
      </ol>

      <h3>The takeaway</h3>
      <p>We didn't have to guess how long jobs run, and we didn't need to tune a threshold. We borrowed a solved problem, and it gave us a worst-case guarantee for free.</p>
    `
  },

  'we-messed-up': {
    slug: 'we-messed-up',
    category: 'Harness Engineering',
    date: 'Oct 2026',
    readTime: '10 min read',
    eyebrow: 'Writing · Harness Engineering · Oct 2026 · 10 min read',
    title: 'We Messed Up (Context)',
    excerpt:
      'How an 85k compaction ceiling caused sawtooth amnesia in long agent runs — and how we replaced it with deterministic pruning, a file ledger, working-set reinjection, and state pinning.',
    html: `
      <h3>The sawtooth</h3>
      <p>If you tailed a long agent job for a while, you'd eventually notice a rhythm. The agent reads a bunch of files, makes progress, hits the compaction threshold, gets summarized — and then immediately re-reads the same files it just read. Progress, compaction, amnesia, re-read. Over and over.</p>
      <p>We called it the sawtooth, because that's exactly what the context graph looked like.</p>

      <figure class="article-figure">
        <svg viewBox="0 0 760 500" width="100%" role="img" aria-label="Context usage and cumulative spend, before and after">
          <rect x="0" y="0" width="760" height="500" fill="#13161e" rx="12"/>
          <text x="24" y="28" font-family="ui-monospace,Consolas,monospace" font-size="13" fill="#cfd4e0">context in the window</text>
          <line x1="70" y1="40" x2="70" y2="190" stroke="#2c3142"/>
          <line x1="70" y1="190" x2="724" y2="190" stroke="#2c3142"/>
          <line x1="70" y1="111" x2="724" y2="111" stroke="#f85149" stroke-dasharray="5 4" stroke-width="1.1"/>
          <text x="724" y="107" font-family="ui-monospace,Consolas,monospace" font-size="11.5" fill="#f85149" text-anchor="end">old ceiling 85k</text>
          <line x1="70" y1="59" x2="724" y2="59" stroke="#ff8a3d" stroke-dasharray="5 4" stroke-width="1.1"/>
          <text x="724" y="54" font-family="ui-monospace,Consolas,monospace" font-size="11.5" fill="#ff8a3d" text-anchor="end">new ceiling 0.70 x window</text>
          <path d="M70,181 L163,111 L163,167 L256,111 L256,167 L349,111 L349,167 L442,111 L442,167 L535,111 L535,167 L628,111 L628,167 L720,111" fill="none" stroke="#f85149" stroke-width="2"/>
          <path d="M70,181 L230,87 L245,101 L330,59 L330,157 L420,87 L435,101 L520,59 L520,157 L610,87 L625,101 L710,66" fill="none" stroke="#56d364" stroke-width="2.2"/>
          <circle cx="245" cy="101" r="3.4" fill="#4fc3f7"/>
          <circle cx="435" cy="101" r="3.4" fill="#4fc3f7"/>
          <circle cx="625" cy="101" r="3.4" fill="#4fc3f7"/>
          <text x="30" y="196" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#6c7382">0</text>
          <text x="24" y="246" font-family="ui-monospace,Consolas,monospace" font-size="13" fill="#cfd4e0">cumulative spend on the same job</text>
          <line x1="70" y1="258" x2="70" y2="408" stroke="#2c3142"/>
          <line x1="70" y1="408" x2="724" y2="408" stroke="#2c3142"/>
          <text x="30" y="413" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#6c7382">0</text>
          <path d="M70,400 L163,388 L163,379 L256,369 L256,359 L349,349 L349,339 L442,329 L442,320 L535,309 L535,300 L628,290 L628,281 L720,272" fill="none" stroke="#f85149" stroke-width="2"/>
          <path d="M70,400 L230,386 L230,384 L330,374 L330,366 L420,359 L420,357 L520,349 L520,340 L610,335 L610,332 L710,325" fill="none" stroke="#56d364" stroke-width="2.2"/>
          <line x1="726" y1="272" x2="726" y2="325" stroke="#e3b341" stroke-width="1.4"/>
          <line x1="722" y1="272" x2="730" y2="272" stroke="#e3b341" stroke-width="1.4"/>
          <line x1="722" y1="325" x2="730" y2="325" stroke="#e3b341" stroke-width="1.4"/>
          <text x="712" y="292" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#e3b341" text-anchor="end">gap keeps</text>
          <text x="712" y="306" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#e3b341" text-anchor="end">widening</text>
          <text x="397" y="432" font-family="ui-monospace,Consolas,monospace" font-size="11.5" fill="#99a0b0" text-anchor="middle">turns, left to right</text>
          <line x1="24" y1="452" x2="48" y2="452" stroke="#f85149" stroke-width="2"/>
          <text x="56" y="456" font-family="ui-monospace,Consolas,monospace" font-size="11.5" fill="#99a0b0">before: 7 compactions</text>
          <line x1="230" y1="452" x2="254" y2="452" stroke="#56d364" stroke-width="2.2"/>
          <text x="262" y="456" font-family="ui-monospace,Consolas,monospace" font-size="11.5" fill="#99a0b0">after: 2 compactions</text>
          <circle cx="440" cy="452" r="3.4" fill="#4fc3f7"/>
          <text x="452" y="456" font-family="ui-monospace,Consolas,monospace" font-size="11.5" fill="#99a0b0">prune (no LLM call)</text>
          <text x="24" y="480" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#6c7382">each step up in the lower panel is a compaction: a full-price summarizer call plus a cache rewrite</text>
        </svg>
        <figcaption>Same job, same model. The top panel is the sawtooth. The bottom panel is why it matters: every tooth in the red line is a step up in spend, and they accumulate.</figcaption>
      </figure>

      <p>Two things were wrong, and they compounded each other.</p>
      <p><strong>The threshold was far too low.</strong> We compacted at a flat 85,000 tokens. On a 200k model that's 42% of the window — the lowest trigger of any agent harness we surveyed, roughly half of what OpenCode, Pi, Claude Code, and Codex use. There was supposed to be an adaptive term (<code>3 x observed floor</code>), but the floor sits around 15–25k in practice, so <code>3 x floor</code> topped out near 75k and <em>never</em> beat the 85k constant.</p>
      <p><strong>Compaction was the only tool we had.</strong> One move: call an LLM, turn the whole window into prose, throw the originals away. That's expensive — a full-price uncached summarizer call over the entire window, <em>plus</em> a complete prompt-cache rewrite afterward. And it's lossy in the worst way, because what it destroys is the agent's working set: the files it had open.</p>

      <div class="modal-callout">
        <strong>The key realization:</strong> most of what fills a context window isn't reasoning. It's bulk tool output — file dumps, grep results, command logs. That stuff is <em>reproducible</em>. If the agent needs it again, it can just call the tool again and get a fresher answer.
      </div>

      <h3>Two tiers instead of one</h3>
      <p>So we split context management into a cheap deterministic tier and the existing expensive one, with separate thresholds.</p>

      <figure class="article-figure">
        <svg viewBox="0 0 760 240" width="100%" role="img" aria-label="Threshold bands">
          <rect x="0" y="0" width="760" height="240" fill="#13161e" rx="12"/>
          <rect x="60" y="56" width="640" height="54" rx="8" fill="#181c26" stroke="#262b38"/>
          <rect x="60" y="56" width="352" height="54" rx="8" fill="#1d2a22"/>
          <rect x="404" y="56" width="92" height="54" fill="#1b2733"/>
          <rect x="496" y="56" width="36" height="54" fill="#2a2119"/>
          <rect x="532" y="56" width="168" height="54" rx="8" fill="#2a1a1a"/>
          <rect x="60" y="56" width="640" height="54" rx="8" fill="none" stroke="#262b38"/>
          <line x1="404" y1="48" x2="404" y2="122" stroke="#4fc3f7" stroke-width="2"/>
          <line x1="532" y1="48" x2="532" y2="122" stroke="#ff8a3d" stroke-width="2"/>
          <line x1="580" y1="48" x2="580" y2="122" stroke="#f85149" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="236" y="88" font-family="ui-monospace,Consolas,monospace" font-size="13" fill="#7fd79a" text-anchor="middle">normal operation</text>
          <text x="450" y="88" font-family="ui-monospace,Consolas,monospace" font-size="13" fill="#7cc7e8" text-anchor="middle">prune band</text>
          <text x="640" y="88" font-family="ui-monospace,Consolas,monospace" font-size="13" fill="#e58a7a" text-anchor="middle">summarize</text>
          <text x="404" y="150" font-family="ui-monospace,Consolas,monospace" font-size="12.5" fill="#4fc3f7" text-anchor="middle">0.55 x window</text>
          <text x="404" y="168" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#6c7382" text-anchor="middle">soft threshold -- 110k</text>
          <text x="532" y="150" font-family="ui-monospace,Consolas,monospace" font-size="12.5" fill="#ff8a3d" text-anchor="middle">0.70 x window</text>
          <text x="532" y="168" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#6c7382" text-anchor="middle">hard ceiling -- 140k</text>
          <text x="600" y="196" font-family="ui-monospace,Consolas,monospace" font-size="12.5" fill="#f85149" text-anchor="middle">0.75 x window</text>
          <text x="600" y="214" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#6c7382" text-anchor="middle">absolute cap -- 150k</text>
          <text x="60" y="38" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#6c7382">0</text>
          <text x="700" y="38" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#6c7382" text-anchor="end">200k context window</text>
        </svg>
        <figcaption>Everything scales with the model's actual window now. A 1M-token model no longer compacts at 8.5% of capacity.</figcaption>
      </figure>

      <h4>Tier 1: deterministic pruning</h4>
      <p>At 55% of the window, we run a prune pass. No LLM call, no prose, no hallucination risk — it just overwrites stale tool <em>results</em> with a placeholder:</p>
      <pre><code>[Earlier read_file output cleared to free context. Call it again if you need it.]</code></pre>
      <p>Note what it <em>doesn't</em> touch: the tool <strong>call</strong> — name plus arguments, on the preceding model message — stays completely intact. The agent keeps a full record of every command it ran, every path it opened, every query it issued. It only loses the bulky output. That's a very different kind of forgetting than summarization.</p>
      <p>Nine tools are prunable (<code>read_file</code>, <code>smart_grep</code>, <code>list_files</code>, <code>run_command</code>, <code>web_search</code>, and friends) — all of them reproducible observations of durable state. <code>ask_user</code> is explicitly protected, because a user's answer can't be re-derived by calling the tool again. <code>write_file</code> and <code>apply_diff</code> aren't in the list either, for a different reason: their payload lives in the call <em>arguments</em>, where pruning can't reach, and their result is a ~10-token confirmation. Pruning them would reclaim nothing.</p>
      <p>Three rules keep the prune pass from cutting into muscle.</p>

      <figure class="article-figure article-figure-compact">
        <svg viewBox="0 0 520 450" width="100%" role="img" aria-label="Which messages a prune pass touches">
          <rect x="0" y="0" width="520" height="450" fill="#13161e" rx="12"/>
          <text x="24" y="26" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#99a0b0">oldest</text>
          <rect x="16" y="304" width="246" height="100" rx="8" fill="#211f16" stroke="#6b5a2a" stroke-dasharray="4 3"/>
          <rect x="24" y="42" width="230" height="24" rx="4" fill="#1a1d27" stroke="#2f3547"/>
          <text x="34" y="58" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#99a0b0">user: build the thing</text>
          <rect x="24" y="72" width="230" height="24" rx="4" fill="#2a1a1a" stroke="#5a2b2b"/>
          <text x="34" y="88" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#b08a8a">list_files /src</text>
          <rect x="24" y="102" width="230" height="24" rx="4" fill="#2a1a1a" stroke="#5a2b2b"/>
          <text x="34" y="118" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#b08a8a">read_file App.tsx</text>
          <rect x="24" y="132" width="230" height="24" rx="4" fill="#1d2a22" stroke="#2f5a3b"/>
          <text x="34" y="148" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#9fd4af">read_file Harness.cs</text>
          <line x1="258" y1="144" x2="272" y2="144" stroke="#2f5a3b"/>
          <text x="278" y="148" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#56d364">rule 3</text>
          <rect x="24" y="162" width="230" height="24" rx="4" fill="#2a1a1a" stroke="#5a2b2b"/>
          <text x="34" y="178" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#b08a8a">run_command build</text>
          <rect x="24" y="192" width="230" height="24" rx="4" fill="#2a1a1a" stroke="#5a2b2b"/>
          <text x="34" y="208" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#b08a8a">smart_grep TokenBudget</text>
          <rect x="24" y="222" width="230" height="24" rx="4" fill="#1d2a22" stroke="#2f5a3b"/>
          <text x="34" y="238" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#9fd4af">read_file App.tsx</text>
          <line x1="258" y1="234" x2="272" y2="234" stroke="#2f5a3b"/>
          <text x="278" y="238" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#56d364">rule 2</text>
          <rect x="24" y="252" width="230" height="24" rx="4" fill="#2a1a1a" stroke="#5a2b2b"/>
          <text x="34" y="268" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#b08a8a">run_command test</text>
          <rect x="24" y="282" width="230" height="24" rx="4" fill="#1a1d27" stroke="#2f3547"/>
          <text x="34" y="298" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#99a0b0">assistant: reasoning</text>
          <rect x="24" y="312" width="230" height="24" rx="4" fill="#242938" stroke="#3a4256"/>
          <text x="34" y="328" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#cfd4e0">smart_grep ceiling</text>
          <rect x="24" y="342" width="230" height="24" rx="4" fill="#242938" stroke="#3a4256"/>
          <text x="34" y="358" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#cfd4e0">read_file Pruning.cs</text>
          <rect x="24" y="372" width="230" height="24" rx="4" fill="#242938" stroke="#3a4256"/>
          <text x="34" y="388" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#cfd4e0">run_command test</text>
          <line x1="266" y1="354" x2="280" y2="354" stroke="#6b5a2a"/>
          <text x="286" y="350" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#e3b341">rule 1</text>
          <text x="286" y="364" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#6c7382">protected tail</text>
          <text x="24" y="418" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#99a0b0">newest</text>
          <rect x="104" y="406" width="12" height="12" rx="3" fill="#2a1a1a" stroke="#5a2b2b"/>
          <text x="122" y="417" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#99a0b0">pruned</text>
          <rect x="186" y="406" width="12" height="12" rx="3" fill="#1d2a22" stroke="#2f5a3b"/>
          <text x="204" y="417" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#99a0b0">kept by a rule</text>
          <rect x="304" y="406" width="12" height="12" rx="3" fill="#1a1d27" stroke="#2f3547"/>
          <text x="322" y="417" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#99a0b0">not prunable</text>
        </svg>
      </figure>

      <ol>
        <li><strong>The protected tail is never touched.</strong> The newest 20% of the window (minimum 15k) is the agent's live working set, so the pass simply stops there.</li>
        <li><strong>Each tool keeps its 2 most recent distinct targets.</strong> Keyed on path / command / query, so re-reading one file ten times costs a single slot instead of ten.</li>
        <li><strong>The top 3 most-read files keep their newest read.</strong> This rescues a file first opened hours ago but returned to constantly — read frequency is the best available signal for what is genuinely core.</li>
      </ol>
      <p>One more gate: the pass costs itself out <em>before</em> mutating anything. Rewriting history invalidates the provider's prompt cache from the first altered message onward, which means a full uncached re-read of the prompt. If the candidate set is worth less than the minimum (10% of window, floor 8k), nothing changes and history stays byte-identical. A trivial saving is a net loss due to cache invalidation.</p>

      <h4>Tier 2: summarization, but with a memory</h4>
      <p>Sometimes pruning isn't enough and you really do have to compact. The question we asked was: <em>why does the agent go amnesiac afterward, and what can we hand it so it doesn't?</em></p>
      <p>Three answers, all of them deterministic — because the failure mode is a model forgetting, and you don't fix that with more prompting.</p>
      <ol>
        <li><strong>A file ledger.</strong> Every <code>read_file</code>, <code>write_file</code>, and <code>apply_diff</code> path gets recorded from the tool-call <em>arguments</em> — not from the model's recollection. The single most common summary defect is an incomplete or invented "Relevant Files" list, and no amount of prompt engineering fixes a model that simply didn't mention a file. The paths are already sitting in history as structured data, so we extract them. The ledger lives outside the history being compacted, so it survives every cycle.</li>
        <li><strong>Working-set reinjection.</strong> After summarizing, we re-read the top 5 files from the ledger <em>fresh from disk</em> and inject them next to the summary, capped at 15k tokens total. The agent's very first instinct after a compaction is to rebuild its working set; doing it once, deterministically, beats letting it rediscover files one turn at a time — and re-reading fixes staleness if a file was edited after being read.</li>
        <li><strong>State pinning.</strong> The most recent <code>update_tasks</code> and <code>update_document</code> call+response pairs are rescued verbatim. Unlike a file read, these carry <em>complete current state</em> — they don't describe the task list, they <em>are</em> the task list.</li>
      </ol>

      <figure class="article-figure">
        <svg viewBox="0 0 760 380" width="100%" role="img" aria-label="History before and after compaction">
          <rect x="0" y="0" width="760" height="380" fill="#13161e" rx="12"/>
          <text x="20" y="22" font-family="ui-monospace,Consolas,monospace" font-size="13" fill="#99a0b0">BEFORE -- 140k tokens</text>
          <rect x="20" y="36" width="720" height="30" rx="6" fill="#242938" stroke="#3a4256"/>
          <text x="380" y="56" font-family="ui-monospace,Consolas,monospace" font-size="12.5" fill="#cfd4e0" text-anchor="middle">system prompt + initial user task</text>
          <rect x="20" y="74" width="500" height="88" rx="8" fill="#2a1a1a" stroke="#5a2b2b"/>
          <text x="270" y="104" font-family="ui-monospace,Consolas,monospace" font-size="13" fill="#e58a7a" text-anchor="middle">compression window -- hundreds of messages</text>
          <text x="270" y="126" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#99a0b0" text-anchor="middle">tool calls, file dumps, reasoning, dead ends</text>
          <text x="270" y="146" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#6c7382" text-anchor="middle">sent to the summarizer, then destroyed</text>
          <rect x="528" y="74" width="212" height="88" rx="8" fill="#1d2a22" stroke="#2f5a3b"/>
          <text x="634" y="108" font-family="ui-monospace,Consolas,monospace" font-size="13" fill="#7fd79a" text-anchor="middle">kept tail</text>
          <text x="634" y="128" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#99a0b0" text-anchor="middle">~15k token budget</text>
          <text x="634" y="146" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#6c7382" text-anchor="middle">5-40 messages, kept verbatim</text>
          <path d="M380,174 L380,202" stroke="#ff8a3d" stroke-width="2"/>
          <path d="M374,196 L380,206 L386,196 Z" fill="#ff8a3d"/>
          <text x="396" y="196" font-family="ui-monospace,Consolas,monospace" font-size="12.5" fill="#ff8a3d">compact</text>
          <text x="20" y="232" font-family="ui-monospace,Consolas,monospace" font-size="13" fill="#99a0b0">AFTER -- ~35k tokens</text>
          <rect x="20" y="246" width="720" height="28" rx="6" fill="#242938" stroke="#3a4256"/>
          <text x="380" y="265" font-family="ui-monospace,Consolas,monospace" font-size="12.5" fill="#cfd4e0" text-anchor="middle">system prompt + initial user task</text>
          <rect x="20" y="282" width="150" height="54" rx="7" fill="#231c33" stroke="#473a66"/>
          <text x="95" y="304" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#b49ae0" text-anchor="middle">pinned state</text>
          <text x="95" y="322" font-family="ui-monospace,Consolas,monospace" font-size="11.5" fill="#6c7382" text-anchor="middle">tasks / document</text>
          <rect x="178" y="282" width="188" height="54" rx="7" fill="#2a2119" stroke="#6b5126"/>
          <text x="272" y="300" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#e3b341" text-anchor="middle">summary (8 sections)</text>
          <text x="272" y="316" font-family="ui-monospace,Consolas,monospace" font-size="11.5" fill="#6c7382" text-anchor="middle">+ file ledger merged in</text>
          <text x="272" y="331" font-family="ui-monospace,Consolas,monospace" font-size="11.5" fill="#6c7382" text-anchor="middle">+ user intent history</text>
          <rect x="374" y="282" width="166" height="54" rx="7" fill="#1b2733" stroke="#2c5570"/>
          <text x="457" y="302" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#7cc7e8" text-anchor="middle">working set</text>
          <text x="457" y="320" font-family="ui-monospace,Consolas,monospace" font-size="10" fill="#6c7382" text-anchor="middle">top 5 files, re-read fresh</text>
          <rect x="548" y="282" width="192" height="54" rx="7" fill="#1d2a22" stroke="#2f5a3b"/>
          <text x="644" y="302" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#7fd79a" text-anchor="middle">kept tail (verbatim)</text>
          <text x="644" y="320" font-family="ui-monospace,Consolas,monospace" font-size="11.5" fill="#6c7382" text-anchor="middle">unchanged</text>
          <rect x="20" y="346" width="720" height="24" rx="6" fill="#1a1d27" stroke="#2f3547"/>
          <text x="380" y="362" font-family="ui-monospace,Consolas,monospace" font-size="11.5" fill="#99a0b0" text-anchor="middle">"Context was compacted. Continue from where you left off. Do NOT re-read files."</text>
        </svg>
        <figcaption>Post-compaction layout. Reading order is deliberate: what you were doing, then the current state of what you were doing it to, then the live tail.</figcaption>
      </figure>

      <h3>How a turn actually decides</h3>

      <figure class="article-figure">
        <svg viewBox="0 0 760 420" width="100%" role="img" aria-label="Decision flow">
          <rect x="0" y="0" width="760" height="420" fill="#13161e" rx="12"/>
          <defs>
            <marker id="turnFlowArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="#4a5265"/>
            </marker>
          </defs>
          <g stroke="#4a5265" stroke-width="1.5" fill="none" marker-end="url(#turnFlowArrow)">
            <path d="M380,56 L380,84"/>
            <path d="M380,124 L380,152"/>
            <path d="M380,196 L380,224"/>
            <path d="M380,268 L380,296"/>
            <path d="M380,340 L380,368"/>
            <path d="M544,174 L660,174 L660,250"/>
            <path d="M544,246 L690,246 L690,330"/>
            <path d="M544,318 L620,318 L620,390"/>
          </g>
          <rect x="256" y="28" width="248" height="30" rx="15" fill="#1b2733" stroke="#2c5570"/>
          <text x="380" y="48" font-family="ui-monospace,Consolas,monospace" font-size="12.5" fill="#7cc7e8" text-anchor="middle">turn starts</text>
          <rect x="216" y="84" width="328" height="42" rx="7" fill="#181c26" stroke="#262b38"/>
          <text x="380" y="103" font-family="ui-monospace,Consolas,monospace" font-size="12.5" fill="#cfd4e0" text-anchor="middle">measure real prompt size</text>
          <text x="380" y="119" font-family="ui-monospace,Consolas,monospace" font-size="11.5" fill="#6c7382" text-anchor="middle">input + cached + cache-creation tokens</text>
          <rect x="216" y="152" width="328" height="44" rx="7" fill="#181c26" stroke="#262b38"/>
          <text x="380" y="172" font-family="ui-monospace,Consolas,monospace" font-size="12.5" fill="#cfd4e0" text-anchor="middle">above soft threshold and off cooldown?</text>
          <text x="380" y="188" font-family="ui-monospace,Consolas,monospace" font-size="11.5" fill="#6c7382" text-anchor="middle">0.55 x window, 5+ turns since last prune</text>
          <rect x="216" y="224" width="328" height="44" rx="7" fill="#181c26" stroke="#262b38"/>
          <text x="380" y="244" font-family="ui-monospace,Consolas,monospace" font-size="12.5" fill="#cfd4e0" text-anchor="middle">prune pass -- worth more than the minimum?</text>
          <text x="380" y="260" font-family="ui-monospace,Consolas,monospace" font-size="11.5" fill="#6c7382" text-anchor="middle">cost it out first; don't trash the cache for scraps</text>
          <rect x="216" y="296" width="328" height="44" rx="7" fill="#181c26" stroke="#262b38"/>
          <text x="380" y="316" font-family="ui-monospace,Consolas,monospace" font-size="12.5" fill="#cfd4e0" text-anchor="middle">still above the hard ceiling?</text>
          <text x="380" y="332" font-family="ui-monospace,Consolas,monospace" font-size="11.5" fill="#6c7382" text-anchor="middle">0.70 x window, 5+ turns since last compaction</text>
          <rect x="256" y="368" width="248" height="40" rx="7" fill="#2a1a1a" stroke="#5a2b2b"/>
          <text x="380" y="387" font-family="ui-monospace,Consolas,monospace" font-size="12.5" fill="#e58a7a" text-anchor="middle">summarize + reinject working set</text>
          <text x="380" y="402" font-family="ui-monospace,Consolas,monospace" font-size="11.5" fill="#6c7382" text-anchor="middle">the expensive path</text>
          <rect x="596" y="250" width="144" height="28" rx="14" fill="#1d2a22" stroke="#2f5a3b"/>
          <text x="668" y="269" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#7fd79a" text-anchor="middle">no, proceed</text>
          <rect x="620" y="330" width="130" height="28" rx="14" fill="#1d2a22" stroke="#2f5a3b"/>
          <text x="685" y="349" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#7fd79a" text-anchor="middle">no, proceed</text>
          <rect x="552" y="390" width="136" height="28" rx="14" fill="#1d2a22" stroke="#2f5a3b"/>
          <text x="620" y="409" font-family="ui-monospace,Consolas,monospace" font-size="12" fill="#7fd79a" text-anchor="middle">no, proceed</text>
        </svg>
        <figcaption>Prune and summarize have separate cooldowns, so a compaction doesn't block the cheap tier and a prune doesn't delay a compaction that's genuinely needed.</figcaption>
      </figure>

      <h3>The guardrails</h3>
      <p>Context management is one of those systems where a bad edge case costs you an entire job, so we built a lot of safety:</p>
      <ul>
        <li><strong>Abort before mutating.</strong> If the summarizer returns nothing usable — refusal, content filter, truncation, transient provider error — we bail with history fully intact. Proceeding with a placeholder would destroy tens of thousands of tokens and replace them with four words.</li>
        <li><strong>Never split a tool call from its result.</strong> The boundary math walks backward past orphaned function responses and past a preceding tool-call turn. A lone <code>tool_use</code> without its <code>tool_result</code> is a hard failure on some model providers.</li>
        <li><strong>Progress guard.</strong> If a compaction reclaimed less than 15%, we raise the ceiling 20% instead of re-triggering next turn. No thrashing.</li>
        <li><strong>Recursive merge.</strong> Every summary after the first is a lossy re-encode of the previous one. The summarizer gets the old summary in a tagged <code>&lt;prior-summary&gt;</code> block with explicit merge rules — and a blunt statement that anything it doesn't carry forward is gone.</li>
      </ul>

      <h3>Why this is the economically correct direction</h3>
      <p>It was tempting to think compacting early is thrifty. It isn't. Carrying warm context between turns hits the cache-read rate, which is roughly 10x cheaper than fresh input. Compacting costs you a full-price uncached summarizer call over the entire window <em>and</em> a complete cache rewrite afterward — then the agent spends its next several turns re-reading files to rebuild what you just deleted.</p>
      <p>Fewer, later compactions is cheaper <em>and</em> behaviorally better. The prune tier is the bit that makes "later" possible without ever overflowing: it buys turns at literally zero marginal cost, and when it can't buy enough, it hands a smaller window to the summarizer anyway.</p>
    `
  },

  'code-mode': {
    slug: 'code-mode',
    category: 'Agent Runtime',
    date: 'Dec 2026',
    readTime: '5 min read',
    eyebrow: 'Writing · Agent Runtime · Dec 2026 · 5 min read',
    title: 'Code Mode: Why One Script Beats Ten Tool Calls',
    excerpt:
      'Replacing turn-by-turn tool loops with an in-process sandboxed JavaScript execute tool so agents fan out parallel reads, filter locally, and keep raw noise out of context.',
    html: `
      <p>The short version: an agent no longer has to make one tool call, wait, read the result, think, and make the next one. With <strong>Code Mode</strong>, it can <strong>write a small JavaScript program</strong> that makes all of those calls at once and returns only what it actually needs.</p>
      <p>The agent ends up doing the same work with fewer model calls, and that means lower spend.</p>

      <h3>The problem with one call per turn</h3>
      <p>Here's how a standard agent loop works:</p>
      <ol>
        <li>The model picks <strong>one or a few</strong> tools in parallel, such as <code>read_file</code>.</li>
        <li>The harness runs it and pastes the <strong>entire</strong> result into the conversation.</li>
        <li>The model rereads the whole conversation, thinks, and picks the next tool.</li>
        <li>Repeat, often dozens of times.</li>
      </ol>
      <p>Each step is a full model round trip, and each intermediate result (a 300-line grep, a directory listing, a file the agent only needed one line from) stays in context for the rest of the job. <strong>We pay for those tokens again on every turn after that.</strong></p>
      <p>Most of those round trips aren't the model reasoning. They're the model waiting to do something it already knew it would do next, like "now read those three files" or "now filter that list."</p>

      <h3>What Code Mode does</h3>
      <p>With Code Mode on, the model gets <strong>one main tool: <code>execute</code></strong>. All the other tools it normally uses show up as typed async functions under a <code>tools</code> global:</p>
      <pre><code>tools.read_file({ path: string, start_line?: number, end_line?: number }): Promise&lt;string&gt;
tools.smart_grep({ query: string, includePattern?: string }): Promise&lt;string&gt;
tools.run_command({ command?: string, timeout_ms?: number }): Promise&lt;string&gt;
// ...every tool the job is allowed to use</code></pre>
      <p>So the model writes a script like this instead of taking five turns:</p>
      <pre><code>const hits  = await tools.smart_grep({ query: "CodeModeFlag", includePattern: "*.cs" });
const paths = [...new Set(hits.match(/[\\w/.-]+\\.cs/g))].slice(0, 5);
const files = await Promise.all(paths.map(path =&gt; tools.read_file({ path })));
paths.map((p, i) =&gt; \`\${p}: \${files[i].split("\\n").length} lines\`)</code></pre>
      <div class="modal-callout">
        That's one turn: a search, five parallel file reads, and some filtering. <strong>Only the final five-line summary goes back into the model's context.</strong> The raw grep output and file contents never reach it.
      </div>

      <h3>Why this lowers spend</h3>
      <p>There are three separate savings:</p>
      <div class="article-table-wrap">
        <table>
          <thead>
            <tr>
              <th>Lever</th>
              <th>What changes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Fewer turns</strong></td>
              <td>A search → read → filter chain that took 5–10 model calls now takes 1–2. Each turn we skip is a full request we don't pay for.</td>
            </tr>
            <tr>
              <td><strong>Smaller context</strong></td>
              <td>Intermediate results stay inside the script. Only the return value reaches the model, so the conversation grows more slowly and each later turn costs less.</td>
            </tr>
            <tr>
              <td><strong>Parallelism</strong></td>
              <td><code>Promise.all</code> runs independent tool calls at the same time. Jobs finish faster in wall-clock time, and less time is spent holding a worker pod.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>The rest of the industry has seen the same thing. Several major coding-agent harnesses now default to this pattern, publicly reporting <strong>about 15% lower model spend and improved benchmark accuracy</strong> after switching. For long, tool-heavy enterprise jobs full of fan-out work — multi-file reads, repo searches, PR checks — the payoff is even bigger.</p>

      <h3>Where it helps most</h3>
      <ul>
        <li><strong>Searching across a codebase:</strong> search, filter the noise, and read only the files that matter, in one step.</li>
        <li><strong>Multi-file changes:</strong> read several files in parallel, make related edits, and run a check, all in one script.</li>
        <li><strong>Fan-out lookups:</strong> query 10 tickets, 8 PRs, or 20 log windows at once, then combine the results.</li>
        <li><strong>Checking your work:</strong> run tests, look at the output, and decide what to do next without an extra model turn.</li>
      </ul>

      <h3>Guardrails: what stays the same</h3>
      <p>Code Mode changes <em>how</em> the model calls tools. It doesn't change <em>which</em> tools it can call.</p>
      <ul>
        <li><strong>Same permissions.</strong> Every <code>tools.*</code> call inside a script goes through the same tool registry, mode allow-lists, and exclusions as a direct call.</li>
        <li><strong>Locked-down sandbox.</strong> Scripts run in an in-process JavaScript engine with <strong>no file, network, or process access</strong>, no imports, and no timers. The only way to reach anything outside the script is the <code>tools</code> object.</li>
        <li><strong>Hard limits per run:</strong> 5 minutes, 50 tool calls, 20,000 characters of output, plus memory and recursion caps. Hitting a limit, syntax error, or exception comes back to the model as readable text so it can recover.</li>
        <li><strong>Full observability.</strong> Each tool call inside a script is still recorded and streamed as its own nested trace under the parent <code>execute</code> call.</li>
        <li><strong>Control tools stay direct.</strong> Harness lifecycle actions like <code>task_complete</code>, <code>ask_user</code>, and state updates remain direct tool calls and cannot be buried inside a script.</li>
      </ul>
    `
  },

  'context-is-everything': {
    slug: 'context-is-everything',
    category: 'Context Engineering',
    date: 'Mar 2026',
    readTime: '5 min read',
    eyebrow: 'Writing · Context Engineering · Mar 2026 · 5 min read',
    title: 'Context Is Everything',
    excerpt:
      'Context is RAM. You don’t win agentic engineering by stuffing giant PRDs and bloated skill packs into a window — you win by maximizing relevance density so every token earns its place.',
    html: `
      <p>Everybody wants to talk about models and a new agentic harness. Bigger model. Better benchmark. More tools. More memory. More agents.</p>
      <p>But in practice, the thing that matters most is usually much simpler: <strong>context.</strong></p>
      <p>Not just how much context a model <em>can</em> take, but how well you manage what actually goes into it. When building AI systems, especially agentic ones, you eventually learn a slightly uncomfortable truth: <strong>you can't win by stuffing everything into the prompt. You win by being brutally selective.</strong></p>

      <h3>Context is basically RAM</h3>
      <p>The cleanest way I know to explain this is: <strong>context is like RAM.</strong></p>
      <p>Yes, models now have larger and larger context windows. Yes, there are clever techniques for retrieval, summarization, memory, and tool use. None of that changes the underlying reality: a model still performs best when the active working set is tight, relevant, and organized.</p>
      <p>You don't make a system faster by throwing random junk into memory. You make it faster by making sure the right things are available at the right time, and everything else stays out of the way.</p>

      <h3>Most people are exploding context</h3>
      <p>Teams build workflows that generate mountains of artifacts — giant PRDs, endless task lists, sprawling notes, speculative plans, duplicated summaries, "memory" that never gets pruned, and capability payloads irrelevant to the current step — and then shovel all of it back into the AI.</p>
      <p>It <em>feels</em> productive because it looks organized. But a lot of the time, it's just <strong>context bloat</strong> — a silent killer. It makes systems more expensive, reduces focus, increases drift, and creates the illusion of thoroughness while quietly reducing precision.</p>

      <h3>Why one-shot app generation breaks down</h3>
      <p>"Build my entire app. Generate the whole architecture. Implement everything end-to-end."</p>
      <p>It's a fun demo shape, but it collapses under real-world complexity — not because the models aren't capable, but because the context becomes too diffuse. The model is trying to hold product thinking, system design, edge cases, constraints, codebase structure, and implementation detail in one giant soup. That soup is where quality dies.</p>
      <p>To actually ship, you need decomposition, objective control, and systems that know what matters <em>right now</em>.</p>

      <h3>Owning your objective system is a superpower</h3>
      <p>You can't fully control the model, the user, or the ambiguity of software work. But you <em>can</em> control what enters the working set, what gets deferred, what gets compressed, what gets linked instead of inlined, and what belongs to the current objective versus a future one.</p>
      <p>When you own the harness, the AI sees the exact repo slice, exact task definition, exact prior decisions, and exact constraints needed for this step. That is where quality starts to feel consistent.</p>

      <h3>Skills can easily become context spam</h3>
      <p>Skills can be useful, but in many implementations they're just another vehicle for inflating context — injecting giant bundles of generalized capability descriptions and canned procedures into situations that don't require them. Overloading the model with every possible skill it could theoretically use is like opening fifty tabs to write one paragraph. Usually a focused, repo-level configuration and one sharp instruction are enough to steer the agent cleanly.</p>

      <div class="modal-callout">
        The goal is not to maximize context. The goal is to maximize <strong>relevance density</strong>. Every token should earn its place.
      </div>
      <p>Context determines clarity. Context determines cost. Context determines whether an agent system feels sharp or sloppy. Model access matters, tools matter, and infrastructure matters — but context is the thing that ties all of it together.</p>
    `
  },

  'pr-reviews': {
    slug: 'pr-reviews',
    category: 'Developer Workflows',
    date: 'Jun 2026',
    readTime: '3 min read',
    eyebrow: 'Writing · Developer Workflows · Jun 2026 · 3 min read',
    title: 'AI Solved Coding. PR Reviews Are the Next Bottleneck.',
    excerpt:
      'Code generation is cheap now, but every PR still needs review, CI triage, and merge conflict resolution. The fastest teams will be the ones that validate and ship code faster.',
    html: `
      <h3>Code is cheap</h3>
      <p>Developers can now generate code, tests, documentation, and even entire features in minutes. The cost of creating code has dropped dramatically, and teams are shipping faster than ever.</p>
      <p>But while code generation has accelerated, the rest of the development lifecycle hasn't. Every pull request still needs to be reviewed. Every CI failure still needs to be investigated. Every merge conflict still needs to be resolved. Every round of review feedback still requires engineering time. The bottleneck hasn't disappeared — it's moved.</p>

      <h3>The problem isn't writing code anymore</h3>
      <p>As AI increases developer output, pull request volume rises with it. Engineering organizations are discovering that scaling code creation is easy compared to scaling code validation. Senior engineers spend more time reviewing than writing; platform teams spend hours investigating failed builds; developers wait on feedback loops that haven't evolved at the same pace as code generation.</p>

      <h3>From passive reviewer to engineering agent</h3>
      <p>Traditional review bots stop at leaving comments. The real shift happens when an autonomous engineering agent lives directly inside the pull request workflow — automatically reviewing diffs, identifying real bugs, and responding to delegated commands right in GitHub:</p>
      <pre><code>/agent review this PR
/agent fix the failing CI
/agent resolve merge conflicts
/agent investigate the broken build
/agent summarize reviewer feedback</code></pre>
      <p>If a build breaks, the agent investigates. If CI fails, it works toward a verified fix. If a branch falls behind, it resolves merge conflicts. No extra context switching, no waiting on manual back-and-forth.</p>

      <div class="modal-callout">
        In the age of AI-generated code, the teams that move fastest won't be the ones that write code faster. <strong>They'll be the ones that review, validate, and ship it faster.</strong>
      </div>
    `
  },

  'cloud-agents': {
    slug: 'cloud-agents',
    category: 'Cloud Agents',
    date: 'Jun 2026',
    readTime: '3 min read',
    eyebrow: 'Writing · Cloud Agents · Jun 2026 · 3 min read',
    title: "Cloud Agents Don't Need Your Laptop Open",
    excerpt:
      'When an agent runs asynchronously in the cloud, your presence and your progress stop being the same thing — close your laptop, pick up your kid, and come back to a green build.',
    html: `
      <p>There's an old, unspoken rule of software work: if you start something, you have to stick around for it. Kick off a build, and you babysit the terminal. Hand off a fix, and you watch the pipeline turn green. Step away, and progress stops with you.</p>
      <p>Cloud agents quietly break that rule. And the best way to explain it isn't a feature list — it's a Tuesday afternoon.</p>

      <h3>A broken build and a kid to pick up</h3>
      <p>A firmware build broke. Someone had pushed changes to a platform repo without adding the matching property ID to the shared feature package — the kind of cross-repo mismatch that's easy to create and miserable to chase down when the relevant symbol could live across dozens of firmware branches.</p>
      <p>An engineer pointed our cloud agent at the failure. It scanned remote branches, traced the conflicting <code>#define</code> back to the shared package, and diagnosed the root cause. From there, he gave it one clear instruction: assign the next available property ID, update the submodule pointer, and kick off a fresh production build.</p>
      <p>Then he closed his laptop and left to go pick up his daughter.</p>

      <h3>What happened while he was gone</h3>
      <p>The agent made the edits, pushed the branch, updated the submodule pointer, triggered the production build, and offered to poll the pipeline in case another failure surfaced.</p>
      <div class="modal-callout">
        "I told it what to do and then packed up to go get my kid, so it made the changes and did the build while I was getting her — my laptop didn't need to be running."
      </div>
      <p>That last line is the whole point.</p>

      <h3>Why this matters</h3>
      <p>When an agent runs in the cloud, your presence and your progress are no longer the same thing. The work isn't tethered to your machine, your battery, your VPN session, or whether you happen to be awake.</p>
      <ul>
        <li><strong>Long-running tasks</strong> — builds, test suites, and multi-step fixes finish on their own time, not yours.</li>
        <li><strong>Wide searches</strong> — scanning every remote branch of a sprawling firmware repo is exactly the tedious work you want to hand off.</li>
        <li><strong>End-to-end follow-through</strong> — not just writing a patch, but pushing it, triggering CI, and verifying the result.</li>
      </ul>
      <p>The future of engineering work isn't being glued to a screen waiting for a green checkmark. It's describing the outcome you want, trusting an agent to carry it across the finish line, and finding it done when you get back.</p>
    `
  }
};
