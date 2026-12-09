# Vibe Dictionary — Overnight Autonomous Astra Goal Charter

> **Mission**: Continuously expand, polish, and complete `vibe-dictionary` (`/Users/mac/.gemini/antigravity/scratch/vibe-dictionary`) into a **complete, world-class, open-source Personal Design System & Authentic Big Tech UI Asset Library**, iterating autonomously until GPT tokens run out. **There is NO upper limit on case count or product completeness — the richer, faster, and more complete, the better.**

---

## 1. Three Equal Pillars (Do NOT just add cases — elevate the entire product & open-source project!)

### Pillar 1 — Unlimited Authentic Big Tech Design Cases (`big-tech-authentic`)
Keep expanding authentic, original-product UI cases across **14+ world-class design systems** with **NO quantity cap** (15–25 new cases per iteration; push past 50+ per brand and add even more iconic systems when ready):
- **Apple** (`apple`): HIG / macOS Sequoia / iOS 18 / visionOS (Spotlight, Safari Tab Bar, Finder Sidebar, AirDrop Sheet, Apple Pay Sheet, Apple Music Mini Player, Reminders, Weather Widget, Storage Bar, etc.)
- **Google** (`google`): Material Design 3 / Gemini / Workspace / Chrome / YouTube Studio (M3 Date/Time Picker, Gmail Compose, Docs Comment Thread, Calendar Popover, Chrome Tab Group, YouTube Analytics, etc.)
- **OpenAI** (`openai`): ChatGPT / Codex / Platform Playground / Sora / Realtime Voice (Canvas Split Editor, Deep Research Progress, GPT Store Card, Assistants Tool Trace, Voice Orb, Batch API Table, etc.)
- **AWS** (`aws`): Cloudscape Design System (S3 Uploader, IAM Policy Simulator, CloudFormation Events, Lambda Test Editor, CloudWatch Log Insights, DynamoDB Explorer, etc.)
- **Tencent** (`tencent`): TDesign / WeUI / WeChat / Tencent Cloud (Cascader/TreeSelect, WeChat Pay Sheet, WeCom Approval, Tencent Docs Collaboration, Cloud Billing Gauge, etc.)
- **Linear / Vercel** (`linear`): Linear App / Vercel Geist (Triage Inbox, Roadmap Timeline, Cycle Burndown, Vercel Build Logs, Env Vars Matrix, Firewall Rule Builder, etc.)
- **Anthropic / Claude** (`anthropic`): `#FAF9F5` parchment + `#D97757` terracotta — Artifacts Split View, Extended Thinking, Claude Code Terminal Diff, Projects Knowledge Base, Prompt Cache Meter, MCP Connector Row, etc.
- **Stripe** (`stripe`): `#635BFF` indigo + `#0A2540` slate — Checkout Payment Form, Radar Fraud Gauge, API Docs Curl/JSON Explorer, Revenue Ledger, Subscription Proration, Webhook Event Log, etc.
- **Figma** (`figma`): `#0D99FF` blue + `#9747FF` purple — Auto Layout Inspector, Variables & Modes Table, Layers Tree, Multiplayer Cursor/Comment Pin, Dev Mode CSS Inspect, Constraints Matrix, etc.
- **Notion** (`notion`): Warm monochrome + `#2383E2` — Slash `/` Command Menu, Database Inline Property Filter, Callout & Toggle, Notion AI Menu, Kanban Status Group, Synced Block, etc.
- **ByteDance / 字节跳动** (`bytedance`): `#3370FF` Feishu / `#165DFF` Arco — Feishu Approval Card, Bitable View Switcher, Lark Doc Toolbar, OKR Progress, Doubao Composer, Volcano Engine GPU Quota, etc.
- **Alibaba / 阿里巴巴** (`alibaba`): `#1677FF` Ant Design 5 — ProTable Query Filter, Statistic KPI Trend, Descriptions Grid, Steps Wizard, Dual Transfer List, Aliyun ECS Status Strip, etc.
- **Microsoft** (`microsoft`): `#0F6CBD` Fluent 2 / Copilot / VS Code — Mica Command Bar, Copilot Sidecar Card, Teams Meeting Bar, VS Code Status Bar, Win11 Quick Settings, etc.
- **Meta / Airbnb** (`meta`): `#FF385C` Airbnb / `#0064E0` Meta / `#25D366` WhatsApp — Airbnb Split Search Pill, Guest Stepper, Superhost Listing Card, Threads Reply Row, WhatsApp Voice Waveform, etc.
- *(Bonus when ready)*: **Shopify Polaris**, **GitHub Primer**, **Raycast**, **Supabase**.

### Pillar 2 — Product Experience, Craft & Performance
Make `http://localhost:5174/` feel like a flagship developer & designer product:
1. **Performance & Bundle Splitting**: Split the 6MB `src/snippets/snippets.json` into on-demand per-slug/per-brand assets (e.g. `public/snippets/<slug>.json` fetched lazily in `CodePreviewPanel`, while CLI/MCP read local files) + lazy-load heavy brand demo modules so Vite HMR and production chunks stay fast even past 1,000+ components.
2. **Gallery & Modal UX**: Add Desktop / Mobile viewport preview toggle inside the expanded Preview modal, keyboard navigation (`J`/`K` or arrow keys) in Focus Curation Deck, one-click export of curated rules directly as `CLAUDE.md` / `.cursorrules` / `AGENTS.md` / `vibe-library.json`, and fix `import.meta.env.BASE_URL` for `/images/*.jpg` so GitHub Pages subpath deployment works 100%.
3. **Polish Existing Demos**: Continuously upgrade any remaining basic demos (`#1–#344`) to match `AppleControlCenter`'s tactile, high-craft studio quality.

### Pillar 3 — Complete Open-Source Ecosystem & Engineering Quality
1. **CLI & MCP Excellence**: Strengthen `bin/vibe-dict.mjs` (`stats`, `list`, `prompt`, `add`, `export-skill`, `doctor`, `init`) and `bin/vibe-dict-mcp.mjs` so any AI coding agent (Claude Code, Cursor, Codex, Antigravity) can plug in effortlessly.
2. **Automated Quality Suite**: Add `scripts/verify-all.mjs` (or Vitest) verifying: zero duplicate IDs/slugs, 100% DemoRegistry coverage, 100% snippet coverage, zero external `https://` image URLs, and CLI + MCP smoke tests.
3. **Open-Source Repo Completeness**: Ensure `README.md` (bilingual CN/EN with architecture diagram, quickstart, CLI/MCP/Presets guide), `LICENSE` (MIT), `CONTRIBUTING.md`, `CHANGELOG.md`, and `.github/ISSUE_TEMPLATE/` + `.github/PULL_REQUEST_TEMPLATE.md` are complete and accurate.

---

## 2. Golden Visual Standard & Hard Constraints
- **Visual Benchmark**: `AppleControlCenter` (macOS Control Center Sliders) in `src/demos/BigTechAuthenticCasesDemos.tsx`. Every component MUST use authentic official brand tokens, `w-full` natural height for dynamic Masonry cards (NO `max-w-[280px]` toy boxes, NO heavy gray outer wrapper stages), and crisp Light/Dark dual-theme support.
- **Clean Chrome**: NO numbered sub-headers (`一、`, `二十五、`, `29、`); single-row normalized tag bar; dynamic Masonry card sizing.
- **Zero External Image URLs**: only `/images/portrait.jpg`, `/images/abstract-art.jpg`, `/images/macro-watch.jpg` (respecting `BASE_URL`) or pure CSS/SVG/Canvas/`lucide-react`.
- **End-to-End Wiring**: Every new asset MUST be registered in `src/data/catalog.json`, `src/demos/DemoRegistry.tsx`, `src/App.tsx` (`BRAND_SECTIONS` if new brand), and synced via `node scripts/generate-snippets.mjs`.
- **Validation Gate**: Before ending each iteration, run `npx tsc --noEmit && npm run build` and `node bin/vibe-dict.mjs stats` (must exit 0). Append a 3-line summary to `OVERNIGHT_LOG.md`.
- **Git Note**: Do NOT waste turns trying to run `git commit` inside the sandbox (`.git/index.lock` is blocked in sandbox); the outer runner script automatically verifies `tsc + build` and commits atomically on `main` after each iteration!
- **Safety**: Never create `.agents/agents/*`, never leak secrets/tokens, never break `http://localhost:5174/`.
