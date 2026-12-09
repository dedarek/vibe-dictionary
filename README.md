# Vibe Dictionary (`VIBE.DICT`)

An interactive React **UI/UX, Motion & AI Design Asset Library** containing **244 live, interactive components & effects** across 24 categories—built for rapid Vibe Coding, visual curation, and AI agent consumption.

## Highlights

- **244 Live Interactive Assets** across 3 domains:
  - **动效与视觉 (85)**: Visual styles, lighting/textures, motion curves (Hitstop, Impact Frame, FLIP, Shared Element), mouse physics, scroll choreography, kinetic typography, and layouts.
  - **UI/UX 原理 (64)**: Tactile precision (Touch Slop, Hysteresis, Input Buffering), responsiveness, state continuity, reliability patterns, HCI cognition, perception, ergonomics, optical typography, accessibility, and AI interaction design.
  - **组件基础设施 (95)**: Base components, AI agentic blocks, app/data blocks, charts, and full-page templates (including MIT-licensed open-source components vendored from [BoardUI](https://github.com/BoardUI/boardui)).
- **Favorite & Delete Curation**: Star (`★ 已收藏`) or delete unwanted effects directly in the UI—persisted to `vibe-library.json` via Vite's local `/api/preferences` middleware.
- **`vibe-dict` CLI**: Lets any AI coding agent read your allowed & favorited design preferences from any directory.

## Quick Start

```bash
npm install
npm run dev
```

## `vibe-dict` CLI

```bash
npm link
vibe-dict stats
vibe-dict list --favorites --json
vibe-dict prompt
```

## Attribution

Open-source UI foundation components under `src/boardui/` are vendored from [BoardUI/boardui](https://github.com/BoardUI/boardui) (MIT License).
