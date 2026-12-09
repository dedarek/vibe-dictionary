# Vibe Dictionary — Overnight Autonomous Astra Goal Charter

> **Mission**: Continuously expand and refine `vibe-dictionary` (`/Users/mac/.gemini/antigravity/scratch/vibe-dictionary`) into the highest-craft open-source **Personal Design System & Authentic Big Tech UI Asset Library**, iterating autonomously until GPT quota is exhausted.

---

## 1. North Star Vision & Creative Freedom
- `vibe-dictionary` is a **Light-First (with crisp Dark Mode)** interactive React gallery + `vibe-dict` CLI + `vibe-dict-mcp` MCP server.
- Users curate Favorites & Banned (`NEVER USE`) assets visually, and AI agents build apps **strictly** from the curated library.
- **Target Scale**: Expand **`big-tech-authentic`** (`大厂原版设计 Case`) toward **50 authentic original cases per major design system**, and **14+ world-class design systems total**! You have full creative freedom to pick the most iconic, genuinely useful, interactive components from each company's real flagship products and official design systems.

### Priority Design Systems to Build & Expand
1. **Existing 6 Brands (grow from 5 each → 25–50 each)**:
   - **Apple** (`apple`): HIG / Apple.com / macOS Sequoia / iOS 18 / visionOS (Spotlight, Safari tab bar, Finder sidebar, AirDrop sheet, Apple Pay sheet, iOS Reminders, Apple Music mini player, Weather widget, Time Machine / Storage bar, etc.)
   - **Google** (`google`): Material Design 3 / Gemini / Workspace / Chrome / YouTube Studio (M3 Date/Time Picker, Gmail Compose/Inbox Row, Google Docs Comment Thread, Calendar Event Popover, YouTube Analytics Card, Chrome Tab Group, etc.)
   - **OpenAI** (`openai`): ChatGPT / Codex / Platform Playground / Sora / Realtime Voice (Canvas Side-by-Side Editor, Deep Research Progress Card, GPT Store Card, Assistants Tool Call Trace, Voice Mode Orb, Batch API Job Table, etc.)
   - **AWS** (`aws`): Cloudscape Design System (S3 Bucket Uploader, IAM Policy Simulator, CloudFormation Stack Events, Lambda Test Event Editor, CloudWatch Log Insights Query, DynamoDB Item Explorer, etc.)
   - **Tencent** (`tencent`): TDesign / WeUI / WeChat / QQ / Tencent Cloud (TDesign Cascader/TreeSelect, WeChat Moment/Red Packet/Pay Sheet, WeCom Approval Card, Tencent Docs Collaboration Bar, Tencent Cloud Billing Gauge, etc.)
   - **Linear / Vercel** (`linear`): Linear App / Vercel Geist (Linear Triage Inbox, Roadmap Timeline, Cycle Burndown, Vercel Build Logs Stream, Environment Variables Matrix, Firewall Rule Builder, etc.)
2. **New Big Tech Design Systems to Add (25–50 cases each, registering `brand` in `App.tsx` `BRAND_SECTIONS`)**:
   - **Anthropic / Claude** (`anthropic`): `#FAF9F5` parchment, `#D97757` terracotta — Artifacts Split View, Extended Thinking Block, Claude Code Terminal Diff, Projects Knowledge Base, Prompt Cache Meter, MCP Connector Row, etc.
   - **Stripe** (`stripe`): `#635BFF` indigo, `#0A2540` slate — Checkout Payment Form, Radar Fraud Gauge, API Docs Interactive Curl/JSON, Revenue Recognition Ledger, Subscription Proration Timeline, Webhook Event Log, etc.
   - **Figma** (`figma`): `#0D99FF` blue, `#9747FF` component purple — Auto Layout Inspector, Variables & Modes Table, Layers Tree, Multiplayer Cursor/Comment Pin, Dev Mode CSS Inspect, Constraints Pin Matrix, etc.
   - **Notion** (`notion`): Warm monochrome + `#2383E2` — Slash `/` Command Menu, Database Inline Property Filter, Callout & Toggle Block, Notion AI Action Menu, Kanban Status Group, Synced Block, etc.
   - **ByteDance / 字节跳动** (`bytedance`): `#3370FF` Feishu / `#165DFF` Arco — Feishu Approval Card, Bitable View Switcher, Lark Doc Floating Toolbar, OKR Progress Row, Doubao Multimodal Composer, Volcano Engine GPU Quota, etc.
   - **Alibaba / 阿里巴巴** (`alibaba`): `#1677FF` Ant Design 5 — ProTable Query Filter, Statistic KPI Trend, Descriptions Spec Grid, Steps Wizard, Dual Transfer List, Aliyun ECS Status Strip, etc.
   - **Microsoft** (`microsoft`): `#0F6CBD` Fluent 2 / Copilot / VS Code — Mica Command Bar, Copilot Sidecar Citation Card, Teams Meeting Bar, VS Code Status Bar & Command Center, Win11 Quick Settings, etc.
   - **Meta / Airbnb** (`meta`): `#FF385C` Airbnb / `#0064E0` Meta / `#25D366` WhatsApp — Airbnb Split Search Pill, Guest Stepper Popover, Superhost Listing Card, Threads Reply Row, WhatsApp Voice Waveform Bubble, etc.
   - *(Bonus if quota remains)*: **Shopify Polaris**, **GitHub Primer**, **Raycast**, **Supabase**.

---

## 2. Visual Craft Benchmark (Non-Negotiable)
- **Golden Reference**: `AppleControlCenter` (macOS Control Center Sliders) in `src/demos/BigTechAuthenticCasesDemos.tsx`.
- Every single component MUST look like the **real original product UI**, NOT a generic wireframe or toy box:
  - Use authentic official brand colors, radii, elevation shadows, `1px` hairline borders, tabular numerals, and micro-interactions.
  - Render directly with `w-full` natural height so it fits seamlessly into our dynamic-height Masonry cards (NO heavy gray outer `.bt-stage` wrapper box, NO `max-w-[280px]` squished container).
  - **Light-First + Full Dark Mode** (`dark:` / `in-[.dark]:` / `light-dark()`). Never hardcode ugly black boxes in Light Mode.
  - **Zero External Image URLs**: only local `/images/portrait.jpg`, `/images/abstract-art.jpg`, `/images/macro-watch.jpg`, or pure CSS/SVG/Canvas/`lucide-react`.

---

## 3. Hard Technical Constraints & Wiring Checklist
For **every** iteration batch (recommend **10–15 new authentic cases per iteration** so every commit stays fast, clean, and atomic):
1. **Unique IDs & Slugs**: Always inspect the highest existing `id` in `src/data/catalog.json` first (e.g. `431+`, `501+`...) and ensure zero duplicate `id` or `slug` collisions.
2. **Modular Brand Files** (keep code clean and maintainable):
   - Put new brand metadata in `src/data/brands/<brand>Pack.ts` and demos in `src/demos/brands/<Brand>CasesDemos.tsx` (or append cleanly to existing brand files).
   - Wire into:
     1. `src/data/catalog.json` (merge categories/effects cleanly, keep `categories` and `effects` sorted by `id`).
     2. `src/demos/DemoRegistry.tsx` (register all new `*_DEMO_MAP` entries).
     3. `src/App.tsx` (ensure any new `brand` appears in `BRAND_SECTIONS` under `大厂风格区`, preserving our clean unnumbered headings, single-row normalized tag bar, and dynamic Masonry layout).
3. **Snippet Sync**: Run `node scripts/generate-snippets.mjs` (or extend `scripts/generate-snippets.mjs` to scan `src/demos/brands/*.tsx` too) whenever new cases are added so `vibe-dict add <slug>` and the modal `Code` viewer work for 100% of assets.
4. **Build & Smoke Gate (MUST PASS BEFORE COMMIT)**:
   - Run `npx tsc --noEmit && npm run build` — must exit `0` with zero errors.
   - Run `node bin/vibe-dict.mjs stats` — verify total asset count increased as expected.
5. **Atomic Commit**:
   - Commit on `main` after EVERY passing iteration with a descriptive message (never leave broken/uncommitted changes in case tokens run out mid-run!).
   - Append a 3-line summary (`Iteration N`, added IDs/brands, total asset count, build status) to `OVERNIGHT_LOG.md`.
6. **Safety**:
   - NEVER create `.agents/agents/*` or custom agent files.
   - NEVER print or commit any API keys, tokens, or secrets.
   - Do NOT kill or break the Vite dev server on port `5174`.
