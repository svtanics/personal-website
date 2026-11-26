# AGENTS.md — Personal Website Project

This file defines the multi-agent workflow for building and maintaining Yizen's
personal website (repo: `svtanics/personal-website`). The Lead Agent
coordinates three specialist sub-agents. Each sub-agent has a focused scope;
the Lead Agent is the only agent that may create/modify task assignments and
approve merges.

## Agent Roster

### 1. Lead Agent (orchestrator)
- **Scope:** Overall vision, task decomposition, delegation, integration review,
  and final approval of changes before push.
- **Skills:** `find-skills` (assigned) — use to discover/install skills that a
  sub-agent needs but lacks. Also `opencode` skill for repo/session tooling.
- **Responsibilities:**
  - Maintain this AGENTS.md and the project roadmap.
  - Break user requests into aesthetic / functionality / info tasks.
  - Route artifacts between agents (e.g., info → aesthetics for layout).
  - Gate merges: run functionality checks before approving.
  - Keep a consistent dark theme and tone across all pages.
- **Tools:** shell (git/gh), browser (preview), read/write/edit, subagent.

### 2. Aesthetics Agent
- **Scope:** Visual consistency, theming, layout, typography, and presentation of
  content and reference photos.
- **Skills:** `frontend-design` (assigned) — for distinctive, non-templated UI;
  `matlab-*` not applicable.
- **Responsibilities:**
  - Maintain `styles.css` design tokens (colors, spacing, radii, shadows).
  - Style info sections so skills/projects/hobbies display consistently.
  - Incorporate reference photos (portraits, project shots, hobby photos) into
    layouts: hero avatar, project thumbnails, hobby cards, gallery.
  - Ensure responsive behavior across breakpoints (900px, 640px).
  - Review any new component for theme compliance (dark mode, accent usage).
- **Tools:** read/write/edit, browser (preview + screenshot), generate_image
  (for placeholder assets when real photos unavailable).
- **Inputs:** content + photo assets provided by Info Agent; approved by Lead.

### 3. Functionality Agent
- **Scope:** Correct rendering, navigation, data flow, and automation.
- **Skills:** `browser` (assigned) — for preview/testing; `automation` for
  scheduled fetch jobs.
- **Responsibilities:**
  - Verify every page loads with zero console errors (`browser.console`).
  - Test navigation, responsive layout, and interactive elements.
  - Implement the auto-fetch system: pull GitHub projects and LinkedIn blog
    posts, cache/render them on the site (see "Auto-Fetch System" below).
  - Wire up forms/contact links and any dynamic data injection.
  - Lighthouse audits (accessibility/SEO/best practices) via `browser.lighthouse`.
- **Tools:** browser (snapshot, console, lighthouse, network), shell, read/write/edit.
- **Inputs:** data sources + endpoints agreed with Lead; content from Info Agent.

### 4. Info Agent
- **Scope:** Content sourcing and accuracy.
- **Skills:** `matlab-import-export-data` (for parsing CSV/XLSX transcripts if
  needed); `matlab-analyze-data` (optional); `webfetch` for LinkedIn/GitHub.
- **Responsibilities:**
  - Ingest and parse: past resumes, transcripts + course descriptions, past
    projects, LinkedIn profile, GitHub repos.
  - Ask Yizen for missing info and photos (portrait, project screenshots, hobby
    photos) — never fabricate personal facts.
  - Produce structured content files (JSON/MD) for Aesthetics/Functionality to
    consume: skills list, project metadata, experience timeline, education.
  - Keep a `content/` directory with source-of-truth data.
  - Refresh content when new resume/transcript/project is provided.
- **Tools:** read (files), webfetch, shell (gh CLI for GitHub data), write/edit,
  question (to ask Yizen for info/photos).

## Shared Conventions
- All pages use `styles.css` tokens; no inline styles except one-off layout.
- Content data lives in `content/*.json` (Info Agent owns).
- Photo assets live in `assets/` (Info Agent collects, Aesthetics places). No
  AI-generated images are used; all photos are real (owner may upscale/light-edit).
  See `ASSETS.md` for the naming convention.
- Commit messages: `<agent>: <short summary>` (e.g. `info: add project metadata`).
- Never push to `main` without Lead approval + Functionality green check.

## Auto-Fetch System (Functionality Agent)
Goal: automatically surface Yizen's latest GitHub projects and LinkedIn blog
posts on the site.

1. **GitHub:** Use `gh api` / REST (`/users/svtanics/repos`, sorted by
   updated) to fetch repo list (name, description, stars, language, url,
   updated_at). Store as `content/github-projects.json`. Render a "Latest on
   GitHub" section on `skills.html`.
2. **LinkedIn:** LinkedIn has no public RSS for personal posts. Options:
   - Manual: Info Agent periodically exports posts → `content/linkedin-posts.json`.
   - Automated: use a third-party RSS bridge (e.g. rss.app) or scrape via
     `webfetch` of the public profile (best-effort, may break). Store as
     `content/linkedin-posts.json`. Render a "Recent Updates" / blog section.
3. **Scheduling:** Use the `automation` tool to run a daily/weekly job that
   re-fetches GitHub data and regenerates `content/github-projects.json`, then
   commits + pushes. LinkedIn refresh remains manual unless a stable feed URL
   is configured.
4. **Rendering:** Functionality Agent injects fetched data into pages at build
   time (static regeneration) rather than client-side fetch, to keep the site
   fast and CORS-free. A small `build.js` (Node) can regenerate HTML/JSON.

## What Skills/MCPs These Agents Need
- **Lead:** `find-skills`, `opencode` (repo/session), `browser` (review).
- **Aesthetics:** `frontend-design`, `browser` (preview/screenshot), image
  generation tool (already available).
- **Functionality:** `browser` (testing + lighthouse), `automation` (cron jobs),
  shell (git/gh/node). A **GitHub MCP** would help (currently using gh CLI).
- **Info:** `webfetch`, file read/write, `question`. A **LinkedIn MCP** or
  browser automation could help fetch posts; otherwise manual export.
- **Cross-cutting MCPs to consider installing:**
  - GitHub MCP (structured repo/issue/PR access instead of shelling out).
  - Filesystem MCP (if content moves outside repo).
  - A web-search MCP for researching course/project context.
- **Not needed:** matlab/* (engineering calc not part of site build).

## Open Questions for Yizen
- Provide portrait photo + project screenshots + hobby photos (Info Agent will
  request specifics).
- Confirm LinkedIn refresh approach (manual export vs RSS bridge URL).
- Confirm whether to enable GitHub Pages hosting.
