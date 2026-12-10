# Vibe Dictionary — Astra Autonomous Goal: 50+ Authentic Cases Per Big Tech Brand

> **SINGLE MISSION**: Expand **`big-tech-authentic`** (`大厂原版设计 Case`) until **EVERY major Big Tech design system has AT LEAST 50 authentic, interactive, `AppleControlCenter`-grade original design cases** (and keep expanding past 50 with no upper limit!).

---

## 1. STRICT SCOPE RULE (READ CAREFULLY)
- **DO NOT** spend iterations modifying `bin/vibe-dict.mjs`, `bin/vibe-dict-mcp.mjs`, `export-kit`, `export-shadcn`, `audit`, `doctor`, `README`, `CHANGELOG`, or `CONTRIBUTING`. All CLI / MCP / tooling / docs work is **COMPLETE** (from Iterations 1–98).
- **EVERY SINGLE ITERATION MUST** add **10–15 brand-new, real, interactive authentic Big Tech original design cases** (`category: 'big-tech-authentic'`) for the lowest-count brand shown in the live scoreboard!

---

## 2. Target Big Tech Design Systems (>= 50 Authentic Cases Each)

### Existing 12 Brands (currently 5 each → grow each to >= 50)
1. **Apple** (`apple`) — Apple HIG / macOS Sequoia / iOS 18 / visionOS / Apple.com (Spotlight, Safari Tab Group, Finder Sidebar, AirDrop Sheet, Apple Pay Sheet, Apple Music Mini Player, Reminders, Weather Widget, Storage Breakdown, iCloud+ Card, Time Machine, Focus Filter, App Store Card, Health Trend, Maps Transit Card, etc.)
2. **Google** (`google`) — Material Design 3 / Gemini / Workspace / Chrome / YouTube Studio (M3 Date & Time Picker, Gmail Compose/Thread, Docs Comment Thread, Calendar Event Popover, Chrome Tab Group, YouTube Studio Analytics, Drive Quota Card, Meet Controls, M3 Bottom Sheet, etc.)
3. **OpenAI** (`openai`) — ChatGPT / Codex / Platform Playground / Sora / Realtime Voice (Canvas Side-by-Side, Deep Research Progress, GPT Store Card, Assistants Tool Trace, Voice Mode Orb, Batch API Job Table, Memory Manager, Custom GPT Builder, Structured Outputs Schema, etc.)
4. **AWS** (`aws`) — Cloudscape Design System (S3 Bucket Uploader, IAM Policy Simulator, CloudFormation Stack Events, Lambda Test Event Editor, CloudWatch Log Insights, DynamoDB Item Explorer, RDS Snapshot Drawer, VPC Route Table, Cost Explorer Strip, etc.)
5. **Tencent** (`tencent`) — TDesign / WeUI / WeChat / WeCom / Tencent Cloud (TDesign Cascader/TreeSelect, WeChat Pay Sheet, WeChat Moments Card, WeCom Approval Card, Tencent Docs Collaboration Bar, Tencent Cloud Billing Gauge, Mini-Program TabBar, etc.)
6. **Linear / Vercel** (`linear`) — Linear App / Vercel Geist (Linear Triage Inbox, Roadmap Timeline, Cycle Burndown, Project Milestone Card, Vercel Build Logs Stream, Env Vars Matrix, Firewall Rule Builder, Edge Middleware Inspector, Speed Insights Gauge, etc.)
7. **Figma** (`figma`) — Auto Layout, Variables & Modes, Prototyping Noodles, Dev Mode CSS/Tailwind, Component Variants, Color Styles, Grid Overlay, Comments Thread, Version History, Plugin Runner, etc.
8. **Notion** (`notion`) — Slash `/` Menu, Database Rollup/Relation, Callout & Toggle, Notion AI Inline Menu, Kanban Board, Timeline/Calendar Switcher, Synced Block, Page Cover & Icon Picker, Formula Editor, etc.
9. **Stripe** (`stripe`) — Checkout Payment Form, Radar Fraud Gauge, API Docs Curl/JSON Explorer, Revenue Recognition Ledger, Subscription Proration, Webhook Event Log, Tax Calculator, Invoice Line Items, Connect Onboarding, Terminal Reader, etc.
10. **Microsoft** (`microsoft`) — Fluent 2 / Copilot / VS Code / Teams / Azure (Mica Command Bar, Copilot Sidecar Card, Teams Meeting Bar, VS Code Command Center & Extensions, Win11 Quick Settings, Fluent TeachingBubble, Azure Resource Blade, etc.)
11. **Alibaba** (`alibaba`) — Ant Design 5 / Aliyun / DingTalk (ProTable Query Filter, Statistic KPI Trend, Descriptions Spec Grid, Steps Wizard, Dual Transfer, Cascader, Popconfirm, Aliyun ECS Status Strip, ARMS Trace Row, etc.)
12. **GitHub** (`github`) — Primer Design System (PR Review Timeline, Actions Workflow Graph, Code Scanning Alert, Branch Protection Rules, Copilot Workspace Plan, Issue Triage Labels, Commit Graph Row, Release Notes Card, etc.)

### Additional 4 Brands to Add & Grow to >= 50 Each
13. **Anthropic / Claude** (`anthropic`) — `#FAF9F5` parchment, `#D97757` terracotta: Claude Composer, Artifacts Split View, Extended Thinking Block, Claude Code Terminal Diff, Projects Knowledge Card, Prompt Cache Meter, MCP Connector Row, etc.
14. **ByteDance / 字节跳动** (`bytedance`) — `#3370FF` Feishu / `#165DFF` Arco: Feishu Approval Card, Bitable View Switcher, Lark Doc Floating Toolbar, OKR Progress, Doubao Multimodal Composer, Volcano Engine GPU Quota, etc.
15. **Airbnb** (`airbnb`) — `#FF385C` Rausch: Floating Split Search Pill, Guest Stepper Popover, Superhost Listing Card, Price Breakdown Modal, Category Icon Scroller, Review Category Bars, Host Calendar Day Cell, etc.
16. **Shopify** (`shopify`) — `#008060` / `#303030` Polaris: Polaris IndexTable, Order Fulfillment Card, Discount Code Builder, Checkout Line Items, Inventory Location Matrix, Analytics Sparkline Card, etc.

*(Remember: when introducing a new `brand` like `anthropic`, `bytedance`, `airbnb`, `shopify`, add it to `BRAND_SECTIONS` in `src/App.tsx` so it appears in `大厂风格区`!)*

---

## 3. Visual Craft Benchmark & Modular Architecture
- **Visual Benchmark**: `AppleControlCenter` (macOS Control Center Sliders) in `src/demos/BigTechAuthenticCasesDemos.tsx` and the existing `Study` brand token shells in `src/demos/authentic/*.tsx`.
- **Every case MUST**:
  - Be genuinely interactive (click, toggle, filter, drag, input, or step).
  - Use authentic official brand colors, typography, radii, elevation, and `w-full` natural height (NO `max-w-[280px]` toy boxes, NO heavy gray outer wrapper stages).
  - Support Light Mode (default) AND Dark Mode (`.dark`) cleanly.
  - Use ZERO external image URLs (only local studio images via `studioImages.ts` or pure CSS/SVG/Canvas/`lucide-react`).
- **Modular Lazy-Loaded Batches** (keep bundle chunks fast & small):
  - Put new batches into lazy-loaded modules under `src/demos/authentic/` (e.g. `AppleBatch2.tsx`, `GoogleBatch2.tsx`, `Anthropic.tsx`, etc.) and wire via `demoPack(() => import('./authentic/...'))` in `src/demos/BigTechAuthenticRegistry.tsx`.
  - Add metadata entries in `src/data/bigTechAuthenticPack.ts` (unique monotonic `id` starting after max ID, unique `case-<brand>-*` slug) and sync `src/data/catalog.json` (preserving exact order & schema).
  - Run `node scripts/generate-snippets.mjs` to update per-asset snippets, `src/data/snippet-dependencies.json`, and `src/data/asset-integrity.json`.

---

## 4. Validation Gate Per Iteration
1. Run `npx tsc --noEmit && npm run build && npm run verify` — MUST exit `0`.
2. Run `node bin/vibe-dict.mjs stats` to confirm total assets increased.
3. Append a concise 3-line summary for `Iteration N` to `OVERNIGHT_LOG.md`.
4. **Do NOT run `git commit`** inside the sandbox (`.git/index.lock` is blocked in sandbox); the outer runner script commits atomically on `main` right after you finish!
