# Vibe Dictionary (`VIBE.DICT`)

[中文使用指南](README.zh-CN.md) · [Live gallery](https://dedarek.github.io/vibe-dictionary/) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

Vibe Dictionary is a React gallery of interactive UI components, motion effects, UX patterns, and AI interfaces. Browse live demos, save the assets you want to reuse, and give your coding agent the same design rules.

## Light-First Gallery

The gallery opens in a light theme and includes a dark mode switch. Browse the Big Tech style zones for Apple, Google Material, OpenAI, AWS, Tencent, Linear / Vercel, Figma, Notion, Stripe, Microsoft VS Code, Ant Design, and GitHub Primer, or filter by asset category and tag. Favorites are preferred assets. Removing an asset adds it to your ban list and marks it **NEVER USE** in the agent prompt.

From the checkout, use Node.js 22 (the version used in CI).

```bash
npm ci
npm run dev -- --port 5174
```

Open the local URL printed by Vite. The development gallery uses the same project preferences and file lock as the CLI and MCP. Set `VIBE_LIBRARY_PATH` before starting Vite to work with a specific project. Favoriting or banning one asset preserves edits to other assets. A conflicting change to the same asset, or a preset applied over a changed list, loads the latest selection so you can choose again. The static GitHub Pages gallery saves curation in the current browser and syncs open tabs on the same origin.

Expand a card and use **桌面** or **手机** to test its responsive layout. Desktop uses a 1024 px viewport and scrolls horizontally on smaller screens. Mobile fits up to 390 px. Switching widths or visiting Code preserves the live demo state.

Copy the address bar to share the current Preview or Code tab. You can also right-click a card’s expand link to copy it or open it in another tab. Back returns to your filters. Shared links use the recipient’s project bans. [Try the local Control Center preview](http://localhost:5174/#/asset/case-apple-control-center) · [Open its source](http://localhost:5174/#/asset/case-apple-control-center/code)

Studies to try from the brand sidebar:

- **Figma Auto Layout Inspector** — switch the frame to vertical flow and change the gap between its children. [Figma auto layout guide](https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma)
- **Notion Synced Block** — edit the handbook or the planning page to update both copies. [Notion synced blocks](https://www.notion.com/help/synced-blocks)
- **Stripe Payout Reconciliation** — select a sample payout and trace its net amount to charges, refunds, and fees. [Stripe payout reconciliation](https://docs.stripe.com/reports/payout-reconciliation)
- **VS Code Source Control** — stage a modified file, then unstage it to move it back to Changes. [VS Code staging guide](https://code.visualstudio.com/docs/sourcecontrol/staging-commits)
- **Ant Design Transfer** — select deployment regions and move them between the source and target lists. [Ant Design Transfer](https://ant.design/components/transfer/)
- **GitHub Viewed File Diff** — mark a file as viewed, then reopen its diff to inspect it again. [GitHub file review guide](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request#marking-a-file-as-viewed)

## Style Presets

Each preset supplies a curated starting set of favorites and banned assets. In the preset picker, selecting a preset replaces both lists. Export `vibe-library.json` to move your curation between the browser and local tools, import it to restore the lists, or reset to clear both lists.

To bring a gallery export or a design kit’s `vibe-library.json` into an existing project, run these commands in that project. Open `changes.json` before applying it. Each row shows the component slug, its current status and its target status, including any bans the snapshot would lift.

```sh
vibe-dict diff ./design-kit/vibe-library.json --json > changes.json
vibe-dict curate changes.json
```

The snapshot sets the target for every installed asset. An asset absent from both lists becomes allowed, and a ban takes priority over a favorite. The diff accepts IDs or slugs and reports unknown incoming entries. Applying the reviewed rows preserves project metadata and unrelated edits. A conflicting edit aborts the batch. Matching selections produce an empty batch that can be replayed. For a terminal summary, omit `--json`. Use `-` as the input filename to read a snapshot from stdin.

The offline CLI offers the same five presets. Run `vibe-dict preset list` to see their IDs, then `vibe-dict preset preview apple-minimal` to see each proposed change, including any bans it would lift. The preview prints an apply command with `--expect <revision>` that checks the change list before writing. To apply against the current selection directly, use `vibe-dict preset apply apple-minimal`. All three commands support `--json`. Applying preserves preferences for assets outside the installed catalog and skips the write when the preset already matches.

Open **预设 → 导出当前策展** and click a filename. `AGENTS.md`, `CLAUDE.md`, and `.cursorrules` contain a snapshot of your current favorites with their implementation prompts, the banned assets, and the rule for remaining catalog entries. Extract `cursor-rules.zip` to get the exact `.cursorrules` filename. Place the rule file in your project root, or merge its design rules into your existing file. Export again after changing your curation.

Choose **下载设计包 (.zip)** in the same menu to download the favorited TSX, dependency manifest, design rules, preferences and license notices. Extract the archive into an empty directory. Its contents match the default CLI `export-kit` for the same selection. With no favorites, the kit still includes your rules and bans.

To keep an existing instructions file in sync with the active project preferences, run these commands from the project root. The second command is suitable for CI.

```sh
vibe-dict sync-rules AGENTS.md
vibe-dict sync-rules AGENTS.md --check
```

The first sync appends a marked section or creates the file. Later syncs replace just that section and preserve your surrounding instructions. You can target any Markdown file or `.cursorrules`. An existing standalone export that matches the current rules is adopted automatically. For an older export, place `<!-- vibe-dict:begin -->` and `<!-- vibe-dict:end -->` on separate lines around the old rules before syncing.

`--check` reads the file and exits with 0 when it matches or 1 when it needs attention. Add `--json` for the resolved paths and the action (`create`, `update` or `unchanged`), or an error message.

| Preset | Focus |
| --- | --- |
| Apple Minimalist Studio | Bento layouts, optical alignment, and spring motion |
| OpenAI Chat & Agent Workbench | Chat, composers, and visible agent progress |
| Google Material Expressive | Color tokens, elevation, and responsive touch controls |
| AWS Cloud & Data Console | Dense tables, faceted navigation, and reliable operations |
| Linear / Vercel Developer Studio | Keyboard navigation, inline editing, and quick feedback |

## Install with shadcn

In a shadcn project using React 19 and Tailwind CSS v4, install any catalog slug by URL. For example, to use the Apple Control Center sliders:

```sh
npx shadcn@latest add https://dedarek.github.io/vibe-dictionary/r/case-apple-control-center.json
```

Import `AppleControlCenter` from `@/components/vibe/CaseAppleControlCenter` (adjust the prefix to your configured components alias). The registry item includes its npm dependencies, named export instructions, and license notices. Use the project's root `.dark` class to switch themes.

Browse the slugs at `r/registry.json` under the gallery URL. For local development, use `http://localhost:5174/r/<slug>.json`. The registry serves the public catalog. Use `vibe-dict add` for installs that enforce project bans.

To share a project's favorites as one installable item, export a new JSON file from the curated project. Copy the file into the receiving shadcn project and run the second command there. [shadcn add reference](https://ui.shadcn.com/docs/cli#add)

```sh
vibe-dict export-shadcn ./vibe-favorites.json
npx shadcn@latest add ./vibe-favorites.json
```

The file contains the selected TSX, named export instructions, versioned dependencies and license notices. Bans take precedence at export time. The recipient installs that snapshot. Select at least one favorite and use a fresh filename for each export.

To let teammates install favorites individually, export a static registry to a new directory:

```sh
vibe-dict export-shadcn ./team-registry --registry
```

`registry.json` lists the available slugs. Each `<slug>.json` contains that component’s TSX, dependencies and licenses. An empty selection produces an empty index. Share the directory for local installs, or serve it as static files. When replacing a hosted registry, switch to the new directory as a whole so removed components disappear from their old URLs.

To share a search result, pass its JSON file to either export format. The first occurrence of each slug sets its position. The command reads current project bans and leaves favorites in place.

```sh
vibe-dict list --brand apple --limit 3 --fields slug > shortlist.json
vibe-dict export-shadcn ./apple-block.json --from shortlist.json
vibe-dict export-shadcn ./apple-registry --registry --from shortlist.json
vibe-dict export-shadcn ./apple-registry --registry --from shortlist.json --check
```

Use `--from -` to read the same JSON from stdin. For an empty shortlist, registry export creates an empty index and block export requires at least one component. Block `--check` expects the file to be absent in that case.

Before publishing, run `vibe-dict export-shadcn ./team-registry --registry --check` from the curated project. It compares every file in that dedicated directory with the current export, including old items that are still reachable by URL after removal from the index. For a single block, run `vibe-dict export-shadcn ./vibe-favorites.json --check`. A project with no favorites should have no block file and an empty registry index. Both checks read local files and exit 0 for an exact byte match or 1 on drift or error. Add `--json` to get the affected paths and reasons in `issues`.

For a hosted registry, add the URL template to the existing `registries` object in the recipient’s `components.json`. For example, set `"@team": "https://design.example.com/r/{name}.json"` using your host and path. If Apple Control Center is in the export, install it with `npx shadcn@latest add @team/case-apple-control-center`. [shadcn registry namespaces](https://ui.shadcn.com/docs/registry/namespace)

## `vibe-dict` CLI

Run the CLI from the checkout with `node bin/vibe-dict.mjs`, or run `npm link` to make `vibe-dict` available from other directories.

Download the CLI and MCP together, then copy `vibe-dictionary.tgz` into your project and run the commands below. Keep the tarball alongside the project lockfile for repeatable offline installs. [Download the offline tools from GitHub Pages](https://dedarek.github.io/vibe-dictionary/downloads/vibe-dictionary.tgz)

```sh
npm install --offline --save-dev ./vibe-dictionary.tgz
npx vibe-dict init
npx vibe-dict doctor
```

To package a local checkout, run `npm pack` there and use its generated filename in the install command.

The archive contains the CLI, MCP server, catalog, standalone snippets, and license notices. The tools use Node.js alone. The CLI installer, gallery Code tab and MCP response list the dependencies for each TSX file. For a desktop MCP client, point `command` at Node and `args` at the absolute path to `node_modules/vibe-dictionary/bin/vibe-dict-mcp.mjs` in your project.

```bash
vibe-dict stats
vibe-dict doctor --json
vibe-dict list --brand apple --favorites --json
vibe-dict list --brand apple --offset 20 --limit 20 --json
vibe-dict show bento-grid
vibe-dict prompt
vibe-dict prompt --compact
vibe-dict export-skill ./SKILL.md
vibe-dict export-kit ./design-kit
vibe-dict add button --out ./src/components/vibe
```

Use `vibe-dict prompt --compact` to give an agent the same Markdown as the gallery’s `AGENTS.md`, `CLAUDE.md` and extracted `.cursorrules`. It includes each favorite’s implementation prompt, every ban, and one rule allowing the remaining catalog. Use `vibe-dict list --search "<terms>"` to find a specific allowed asset. The default `prompt` still lists the whole catalog. Skills generated by `export-skill` request the compact rules on each use.

Run `vibe-dict add case-apple-control-center --dry-run --json` to see the destination, named import and required packages before writing a file. For example, the installed `CaseAppleControlCenter.tsx` exports `AppleControlCenter`. The printed import path is relative to the component’s directory. Add the listed dependencies to your app and configure Tailwind CSS for its source files.

Run `vibe-dict add case-apple-control-center --package-json ./package.json` to require the app to declare every selected component’s dependencies before copying any files. The check also works with `--favorites`, `--from`, and `--kit`. If a package name is missing from the manifest’s dependencies, devDependencies, peerDependencies, and optionalDependencies, the entire install exits 1. With `--json`, each entry in `missingDependencies` gives the package name, the catalog’s version range, and the slugs that require it. Dry runs and forced installs use the same check. Version compatibility and installed package contents are outside its scope.

To match the gallery’s theme switch, put `.dark` on the root element in dark mode. In your Tailwind v4 stylesheet, add `@custom-variant dark (&:where(.dark, .dark *));` so your app’s utilities switch with the BoardUI component styles.

Run the same command without `--dry-run` to install. The JSON report’s `action` is `create` for a new file or `skip` for identical source. When the destination has different contents, `add` preserves it, reports `conflict` and exits with status 1. Pass `--force` to replace that file, or combine `--force --dry-run` to preview the replacement. Project bans apply to every mode.

To install a shortlist in one pass, run `vibe-dict add case-apple-control-center masonry-layout token-input`. You can mix catalog IDs and slugs. The CLI installs each distinct component once, in first-requested order, and preserves your project preferences. Add `--dry-run --shared-media --json` to see the components, combined dependencies, images and license notices. An unknown or banned selection or a pre-existing file conflict stops the batch before it writes any files.

To install a ranked search result, save it for review or pipe it directly into a dry run.

```sh
vibe-dict list --search "apple slider" --limit 3 --fields slug > shortlist.json
vibe-dict add --from shortlist.json
vibe-dict list --brand apple --fields slug | vibe-dict add --from - --dry-run --json
```

Each filter takes one nonblank value. Both `--brand apple` and `--brand=apple` work. An unknown option, stray argument, or missing or repeated filter value makes `list` exit 1 with a diagnostic on stderr and empty stdout. A valid query with zero matches produces an empty JSON array when using `--fields slug`.

`--from` reads a JSON array of objects and uses only each row’s `slug`. Full `list --json` results also work. The installer checks current project bans, keeps the first occurrence of each slug, and returns a batch report even for one result. An empty list creates no files.

Use the same list in CI with `vibe-dict audit --require-from shortlist.json --json`, passing the same `--out` used for installation. A missing component gives exit status 1. The `missingRequested` array lists its slug and expected TSX filename, once per component in shortlist order. Use `--require-from -` to read from stdin. The audit also checks every other installed catalog component.

Before writing, `add` checks the selected snippets and required license files against the offline package’s SHA-256 manifest. This also applies to `--dry-run` and `--force`. A missing or mismatched digest stops the batch with exit status 1 and identifies the affected path. Run `vibe-dict doctor` to check the entire installation.

`vibe-dict add` includes the dictionary MIT notice in the output directory’s `licenses/` folder. BoardUI components also include the BoardUI MIT notice, and `token-input` includes its Apache 2.0 notice. Keep these files with the components you redistribute. Repeating an install restores missing notices, including for components installed with an older CLI. Use `--dry-run --json` to see the paths and actions in `notices`.

For a Vite app, run `vibe-dict add masonry-layout --shared-media` to install TSX with local image files. Each distinct image is stored once in `media/` inside the component output directory. Keep that folder beside the TSX when moving components. Use `--dry-run --json` to preview each image path and action. Repeating the install restores missing images. Run `vibe-dict audit` to verify the installed source and image bytes.

Run `vibe-dict add --favorites --dry-run --json` to preview installing the current project’s favorites into your app. The report lists each component’s destination and named import and the combined package requirements. Add `--shared-media` to list each distinct image once. Remove `--dry-run` to install. The installer checks all selected files before writing. A pre-existing conflict stops the batch with exit status 1. `--force` replaces conflicting files in the selection. Repeating the command skips identical files. Removing a favorite leaves its installed copy in place.

To share your favorites, run `vibe-dict export-kit ./design-kit` with a new directory name. The kit contains one TSX file per favorite under `components/`. Use `manifest.json` to find each file’s named export and the combined list of packages your app needs. For example, a favorited Control Center exports `AppleControlCenter` from `components/CaseAppleControlCenter.tsx`. Use the same Tailwind setup as for `add`.

To share the kit as one compressed file, use a fresh filename. Extract it to an empty directory to get the same files as a directory export.

```sh
vibe-dict export-kit ./design-kit.zip --zip --shared-media
vibe-dict export-kit ./design-kit.zip --zip --shared-media --check
```

ZIP export also accepts `--from` and `--package`. With the same options and Node.js toolchain, `--check` compares archive bytes and exits 1 on drift. To check the contents after extraction, run the directory check on the extracted folder.

To package search results directly, save the selection and pass it to both export and verification.

```sh
vibe-dict list --brand apple --limit 3 --fields slug > shortlist.json
vibe-dict export-kit ./apple-kit --from shortlist.json --package --shared-media
vibe-dict export-kit ./apple-kit --from shortlist.json --package --shared-media --check
```

Use `--from -` for stdin. The kit records each slug once in first-seen order. Its portable favorites and design rules reflect that selection and carry over the project's bans. The source preferences stay intact. An empty list creates a kit with zero components. A banned selection stops export or verification.

To install your favorites as a private npm package in a React 19 app that compiles TSX, export an installable tarball from the curated project.

```sh
vibe-dict export-kit ./design-kit.tgz --tarball
vibe-dict export-kit ./design-kit.tgz --tarball --check
```

Copy the file to the receiving app and run `npm install ./design-kit.tgz`. The tarball includes the same package manifest and content-derived version as a directory export with `--package`. Use `--from` for a ranked shortlist and `--shared-media` for deduplicated images. Pass the same options and use the same Node.js toolchain for a byte-for-byte `--check`. The package declares version ranges for the selected components’ dependencies. A kit containing Apple Control Center provides this import path.

```tsx
import { AppleControlCenter } from '@vibe-dictionary/kit/case-apple-control-center'
```

Add `@import "@vibe-dictionary/kit/tailwind.css";` just after the Tailwind import in the app’s v4 stylesheet. This registers the installed components for utility generation. Keep the root `.dark` variant described above. New shared-media npm kits use static image imports. Vite resolves those images with its default dependency optimizer, including when another package re-exports a component. Re-export and reinstall older kits to pick up this change.

A team can share one large npm kit while each app generates Tailwind utilities for just the components it uses. Export with `vibe-dict export-kit ./design-kit.tgz --tarball --component-styles`. In an app using Bento Grid, replace the whole-kit stylesheet import with the component import below.

```css
@import "tailwindcss";
@import "@vibe-dictionary/kit/styles/bento-grid.css";
@custom-variant dark (&:where(.dark, .dark *));
```

Add a stylesheet import for each slug the app renders, including components loaded with `React.lazy`. Use the kit’s own package name for custom kits. The whole-kit `tailwind.css` entry covers pickers that can render every component. Directory and ZIP exports also accept `--component-styles`. Pass the same flag when running `--check`.

To install multiple kits in one app, give each its own package name. For example, export a shortlist containing Bento Grid and install the tarball alongside your default kit.

```sh
vibe-dict list --search bento-grid --limit 1 --fields slug > layout.json
vibe-dict export-kit ./layout.tgz --tarball --from layout.json --package-name @studio/layout
vibe-dict export-kit ./layout.tgz --tarball --from layout.json --package-name @studio/layout --check
npm install ./layout.tgz
```

Import `BentoGridDemo` from `@studio/layout/bento-grid` and add `@import "@studio/layout/tailwind.css";` after the Tailwind import. The package name is part of the content-derived version. `--package-name` also enables npm packaging for directory and ZIP exports and accepts an unscoped name such as `studio-layout`.

For a runtime component picker, add `--lazy` to an npm kit export. For example, with Apple Control Center in your favorites, run `vibe-dict export-kit controls.tgz --tarball --lazy` and install the tarball. The package’s `react/lazy` entry exports one typed loader per selected slug in manifest order.

```tsx
import { lazy } from "react"
import { componentLoaders } from "@vibe-dictionary/kit/react/lazy"

export const ControlCenter = lazy(componentLoaders["case-apple-control-center"])
```

Render `<ControlCenter />` inside a React `Suspense` boundary. Importing the loader table defers the component modules until their loaders run. Use `keyof typeof componentLoaders` for the picker’s slug type. For a named kit, import from its own package path (e.g. `@studio/layout/react/lazy`). Directory and ZIP exports also accept `--lazy` to enable npm packaging. Pass the same flag to `--check`.

For a client-side Vite app, run `vibe-dict export-kit ./design-kit --shared-media` to store each distinct image once. Copy `components/` and its sibling `media/` together. Each component’s `media` array in the manifest lists the files it uses. Vite resolves the module-relative image URLs against your deployment base. The default export keeps images embedded for single-file reuse.

From the project that owns the curation, run `vibe-dict export-kit ./design-kit --check` to verify a complete kit before sharing it. Include `--shared-media` when checking a shared-media export. The check compares the entire directory with a fresh export from the installed dictionary and active project preferences, including the manifest, rules and license notices. Keep the kit in a dedicated directory. Exit status 0 means an exact match. On drift, `--json` lists the relative paths and reasons in `issues` and the command exits with status 1. Checking only reads files.

To verify a kit you received, run this command **from the receiving project** with the same dictionary revision as the producer. Pass a ZIP downloaded from the gallery or created with `export-kit --zip`, a tarball created with `export-kit --tarball`, or an exported directory.

```sh
vibe-dict verify-kit ./vibe-design-kit.zip --json
vibe-dict verify-kit ./design-kit.tgz --json
```

Direct archive verification reads entries in memory (128 MiB limit for both the archive and its uncompressed contents). For larger or repacked kits, verify the extracted directory.

The command takes the ordered selection and format from the kit, regenerates the expected files locally, and compares every file byte for byte. Exit status 0 means the kit matches its enclosed selection and every included component is allowed in the receiving project. On failure, `issues` lists file differences, `bannedSlugs` lists project bans found in the selection, and unreadable metadata produces an `error`.

To install the components from a received kit into your app, run these commands from the receiving project with the same dictionary revision used to export it.

```sh
vibe-dict add --kit ./vibe-design-kit.zip --shared-media --dry-run
vibe-dict add --kit ./vibe-design-kit.zip --shared-media
```

`--kit` accepts a gallery ZIP, CLI ZIP, tarball or exported directory. It verifies the entire kit and checks project bans before installing the selected components in manifest order under `src/components/vibe`. The installer writes the TSX and required license notices, plus local images with `--shared-media`. It keeps the receiving project's preferences and agent instructions. Use `--out <dir>` for a different destination or add `--from shortlist.json` to require a reviewed selection and order. A file conflict stops the batch. After inspecting local edits, use `--force` to replace conflicting files in a verified install.

After installation, keep the original kit and run the following read-only check in CI. Use the same `--out` directory as the install.

```sh
vibe-dict audit --require-kit ./vibe-design-kit.zip --json
```

The command verifies the directory, ZIP or tarball against the dictionary and current project bans, then checks that every selected TSX is present. Missing components appear in `missingRequested` in kit order. It also audits all recognized components in the install directory, including their referenced images and required license notices. Any difference gives exit status 1. Add `--require-from shortlist.json` to check the kit against a separately reviewed selection and order.

For a directory dedicated to the kit, run `vibe-dict audit --require-kit ./vibe-design-kit.zip --exact --json`. This also exits 1 if a component removed from the kit is still installed, or if a top-level `.tsx` filename is unknown. Review `unexpectedComponents` for extra catalog slugs and filenames and `unrecognized` for other TSX names. The audit leaves the files in place.

You can also use `--exact` with `--require-from shortlist.json` or `--require-favorites`. Adding `--require-favorites` to a kit or shortlist includes the receiving project's favorites in the expected set. An empty selection expects zero top-level TSX files. The membership check covers top-level `.tsx` files only.

To require the exact components you reviewed, run `vibe-dict verify-kit ./vibe-design-kit.zip --from shortlist.json --json` in the receiving project. Directories and tarballs accept the same option. Supply ranked JSON rows with a `slug` field, or use `--from -` for stdin. As in `export-kit`, repeated slugs count once, in first-seen order. An empty list requires an empty kit. With `--from`, `selectionMismatch` is `null` on a match. Otherwise the command exits with status 1 and reports the first differing position (starting at 1), the expected slug and the actual slug. A `null` slug marks the end of that list.

Both `export-kit` and `export-shadcn` verify each selected snippet and each license they include against the packaged SHA-256 manifest. This also applies to `--check`. A damaged input stops the command with exit status 1 before it publishes the export. With `--json`, the `error` field names the affected path.

Run `vibe-dict audit --out ./design-kit/components --json` to verify the exported TSX and image bytes. A missing or changed image appears in the affected component’s `mediaIssues` and makes the command exit with status 1.

The kit includes your compact rules in `AGENTS.md`, an importable `vibe-library.json`, and the project and vendored license notices. Banned assets appear in the rules and preferences only. An empty favorites list produces an empty components directory. Use `--json` for the export path, counts, and dependencies.

After updating the dictionary or your project's bans, run `vibe-dict audit` in the directory where you ran `add`. Use `--out <dir>` for a custom component directory. The audit compares top-level TSX files with their installed dictionary version byte for byte and checks current curation. It identifies components by their CLI filenames. Renamed files and other unknown TSX names appear under `unrecognized`.

If your app installs the project favorites, run `vibe-dict audit --require-favorites --json` in CI. Each missing favorite appears in `missingFavorites` with its slug and expected TSX filename, and the command exits 1. It also checks every installed catalog component, including allowed components outside the favorites list. Use the same `--out` directory as the install. Run `vibe-dict add --favorites` to restore missing files.

For components installed with `add`, run `vibe-dict audit --require-notices --json` to compare the required files under `licenses/` byte for byte with the dictionary. A missing, changed, unreadable or wrong-type notice makes the command exit 1. Each affected path appears once in `noticeIssues`, with the installed slugs that need it in `requiredBy`. Use the same `--out` as the install. For an exported kit, `export-kit --check` verifies its own license layout.

The audit verifies each packaged snippet against the offline SHA-256 manifest before using its source or dependency list. A damaged reference appears as `source: "unavailable"` with its path. With `--require-notices`, a damaged packaged license likewise appears as `unavailable` in `noticeIssues`.

For CI, use `vibe-dict audit --json`. Each recognized component has a `source` value (`identical`, `different`, or `unavailable`) and its curation `status`. A banned component, a source difference, or a failed read gives exit status 1. Unrecognized names are informational. Review differences for local edits or upstream changes. The command only reads files.

Run `vibe-dict audit --package-json ./package.json --json` to check whether the consuming app declares the packages its copied components require. For example, an app with Apple Control Center and Bento Grid needs `lucide-react`. If the app omits it, the audit exits with status 1 and reports it once in `missingDependencies`, with the dictionary’s version range and both component slugs in `requiredBy`. This compares the original snippets’ requirements with package names in dependencies, devDependencies, peerDependencies and optionalDependencies. Installed versions and imports added by local edits are outside this check.

For a full machine-readable list of allowed assets, pipe `vibe-dict list --json` to your reader. To page through it, start with `--offset 0 --limit 20` and increase the offset by 20 until a page has fewer than 20 items. Unsearched lists follow catalog order. Text searches rank exact slugs, names and aliases first, then matches in those fields, then tags and category or brand labels. Matches found only in descriptions, interaction hints or prompts follow. Ties retain catalog order. Pagination applies after filtering and ranking. `--search` uses the same search as the gallery filter, jump palette, and MCP. Each space-separated term must match the asset, in any order. Terms can match different fields, including interaction hints, category titles and translated tags. Try `vibe-dict list --search "苹果 滑块"` or use `"#403"` for the exact catalog ID. The gallery filter stays within the selected section. The jump palette searches all allowed assets. Press ↑ or ↓ to choose a result and Enter to jump to its card.

Use `vibe-dict list --fields slug` for a JSON shortlist. To compare implementation prompts and required packages for your top three matches, run:

```sh
vibe-dict list --search "apple slider" --limit 3 --fields slug,vibePrompt,dependencies
```

For the same result with MCP `search_assets`, pass `{"query":"apple slider","status":"allowed","limit":3,"fields":["slug","vibePrompt","dependencies"]}`. Both MCP search and list accept the field names shown in `vibe-dict --help`. Selection applies to each result after filtering, ranking and pagination. Package names come from the offline index. Use `--count-by` in a separate query for aggregate counts.

To find components that use packages your app already declares, run `vibe-dict list --package-json ./package.json`. For example, add `--brand apple --search slider` to narrow the results. The filter matches each snippet’s required package names against dependencies, devDependencies, peerDependencies and optionalDependencies in the specified manifest. It compares names only. Check version ranges and optional package availability before installing.

To see which brands have authentic cases, run `vibe-dict list --category big-tech-authentic --count-by brand`. Pass a returned value to `--brand` to list its components. Use `--count-by category` or `--count-by tag` to discover those filters. Counts cover all matching assets after search and curation filters. Each asset counts once per distinct value and can belong to several brands or tags. The JSON includes `totalAssets`, `withoutValue` (assets missing this field), and `totalValues`. Offset and limit page the filter values in descending count order, with alphabetical ties.

CLI 与 MCP 浏览时按目录顺序分页，搜索时按相关性分页。查询同一组可用资产时，CLI 使用 `list`，MCP 使用 `list_assets` 并指定 `status: "allowed"`。两端均可省略 `limit` 读取从当前位置到末尾的全部结果。

Run `vibe-dict init` from a project's root to create an empty `vibe-library.json`. You can also place a gallery export there. Running `init` again preserves the existing file. `vibe-dict stats` prints its path.

`favorite`, `unfavorite`, `delete` and `restore` accept multiple IDs or slugs in one edit. `favorite` also lifts an existing ban. Use the first command to save a preview. Review the status changes before applying the file with the second command.

```sh
vibe-dict favorite case-apple-control-center bento-grid --dry-run --json > favorites-plan.json
vibe-dict curate favorites-plan.json
```

The preview leaves project preferences untouched. An unknown target or option rejects the whole command. Repeated targets count once.

To restore banned Apple assets, save a filtered shortlist, preview the changes, and apply the reviewed plan.

```sh
vibe-dict list --status deleted --brand apple --fields slug,name > shortlist.json
vibe-dict restore --from shortlist.json --dry-run --json > restore-plan.json
vibe-dict curate restore-plan.json
```

`list --status` accepts `allowed` (the default, including favorites), `favorite`, `deleted`, or `all`. All four curation commands accept `--from <file>` or `--from -` for stdin. Each row selects one slug. The command reads its current project status after loading the shortlist. An empty array changes nothing.

To curate several assets together, save the following JSON as `changes.json` and run `vibe-dict curate changes.json --json`. Use `vibe-dict curate - --json` to read the same document from stdin, or pass it directly to the MCP tool `curate_assets`.

```json
{
  "changes": [
    { "slug": "case-apple-control-center", "from": "allowed", "to": "favorite" },
    { "slug": "bento-grid", "to": "allowed" }
  ]
}
```

Each slug may appear once. Set `to` to `favorite`, `deleted` (banned), or `allowed` (clears a favorite or ban). Include `from` to check a previously observed status before changing it. An entry already at its target counts as unchanged. An invalid entry or conflicting status cancels the entire batch. The result gives the changed and unchanged counts and the active preferences path. Replaying a completed batch preserves the file timestamp.

To apply a batch and keep a way back, save the undo plan to a fresh file. Run the second command in the same project when you want to restore the previous statuses.

```sh
vibe-dict curate changes.json --print-undo > undo.json
vibe-dict curate undo.json
```

`favorite`, `unfavorite`, `delete`, and `restore` also accept `--print-undo`. The plan contains only entries changed by that invocation. Undo skips an entry already restored and rejects the whole batch if an entry has moved to a third status. For MCP, pass `"includeUndo": true` to `curate_assets` and save the response’s `undo` object.

Run `vibe-dict doctor` from the consumer project to see which preferences file the tools will read. It checks that file, catalog IDs and slugs, and the dependency index. It also compares every packaged snippet (TSX and metadata) and all three license notices with the SHA-256 manifest shipped in the archive. Exit status 0 means all checks passed. On status 1, `doctor --json` lists the affected paths and reasons in `issues`. The check is read-only. For a damaged installation, reinstall from the original archive. In a source checkout, run `node scripts/generate-snippets.mjs` after intentional source changes, then use `npm run verify` to check freshness and compile the exports.

The CLI and MCP use the same lookup order. An explicit `VIBE_LIBRARY_PATH` takes priority, followed by the nearest `vibe-library.json` in the working directory or its ancestors, then an existing library in the dictionary checkout. A fresh archive starts with empty preferences. Its first edit creates the file beside the nearest project `package.json`, or in the working directory when there is no project manifest. For a desktop MCP client with a different working directory, set `VIBE_LIBRARY_PATH` to the project's absolute file path in the server environment. The catalog and snippets come from the installed dictionary.

在业务项目根目录运行 `vibe-dict init`，或将画廊导出的 `vibe-library.json` 放到该目录。随后在项目子目录运行 `vibe-dict stats` 即可核对生效的文件。给桌面 MCP 客户端配置同一路径后，它和 CLI 就会共用收藏与黑名单。

The gallery’s Code tab, CLI `add`, and MCP `get_asset_code` share the generated files in `public/snippets/<slug>.json`. Opening Code fetches only the selected asset. The CLI and MCP read it from disk. After editing a demo, run `node scripts/generate-snippets.mjs` to refresh the exports. Use the named exports in `src/data/studioImages.ts` for studio photos and illustrations. The gallery resolves them against the Vite base path, and each standalone TSX embeds the media it uses.

## `vibe-dict-mcp` MCP server

The server requires Node.js and runs over stdio with no npm dependencies. It reads the catalog and optional snippets from the checkout. Its curation follows the CLI lookup order above.

In a client with an MCP prompt picker, choose **design-system** to insert the same rules as `vibe-dict prompt --compact`. Choose **implement-component** and enter a slug such as `case-apple-control-center` to insert its design specification, interaction to verify, and source URI. Clients with argument completion can find slugs by name, brand, tag or catalog ID (for example `#403`). Each request uses the current project's bans. [MCP prompts](https://modelcontextprotocol.io/specification/2025-11-25/server/prompts)

MCP verifies the selected snippet against the packaged SHA-256 manifest on every source or image read, including resumed pages. Reading a license URI verifies that notice. If a file is missing or its digest differs, the request returns an error naming the file. Run `vibe-dict doctor` to check the rest of the installation.

In a client's MCP resource picker, attach **Project design rules** (`vibe://project/rules.md`) to use the current compact Markdown rules. Favorite a component to put its TSX in the same picker. Refresh the list after changing your selection.

To read another allowed component by slug, use the resource template `vibe://components/{slug}.tsx`. For example, `vibe://components/case-apple-control-center.tsx` returns the standalone source. Each read checks current project bans, including reads through a previously saved URI. Resource lists paginate in catalog order. For byte-limited source reads, use the `get_asset_code` tool. [MCP resource protocol](https://modelcontextprotocol.io/specification/2025-11-25/server/resources)

Use this JSON in `claude_desktop_config.json` for Claude Desktop or `.cursor/mcp.json` for Cursor. Replace the example paths with the server script and the library created by `vibe-dict init`. Omit `env` to use directory lookup. If your desktop client cannot resolve `node`, set `command` to the absolute path to the Node binary. [Claude Desktop setup](https://modelcontextprotocol.io/docs/develop/connect-local-servers)

```json
{
  "mcpServers": {
    "vibe-dict": {
      "command": "node",
      "args": ["/absolute/path/to/vibe-dictionary/bin/vibe-dict-mcp.mjs"],
      "env": { "VIBE_LIBRARY_PATH": "/absolute/path/to/your-project/vibe-library.json" }
    }
  }
}
```

For Codex, register the same command using `codex mcp add vibe-dict -- node /absolute/path/to/vibe-dictionary/bin/vibe-dict-mcp.mjs`, or add this entry in `~/.codex/config.toml`. [Codex MCP configuration](https://developers.openai.com/codex/mcp)

```toml
[mcp_servers.vibe-dict]
command = "node"
args = ["/absolute/path/to/vibe-dictionary/bin/vibe-dict-mcp.mjs"]
```

| Tool | Arguments and result |
| --- | --- |
| `list_assets` | Filter by `category`, `brand`, `tag`, or `status`, then page with optional `offset` and `limit`. Pass `"availableDependencies":["react","tailwindcss"]` to limit results to components requiring only those packages. Status defaults to `all` and accepts `favorite`, `allowed`, or `deleted`. `allowed` includes favorites. Add `countBy` (`brand`, `category` or `tag`) to page through filter values and counts. |
| `search_assets` | Search catalog text with `query`. Accepts the same filters, counts and pagination as `list_assets`. For example, `{"query":"slider","countBy":"brand","status":"allowed"}` shows which brands have matching permitted assets. |
| `get_asset_details` | Pass a `slug` to read the catalog entry, interaction hint, implementation prompt and current project status. This reads only the catalog and preferences, including for banned assets. |
| `get_install_manifest` | Pass search or list rows as `assets`, for example `{"assets":[{"slug":"token-input"},{"slug":"case-apple-control-center"}]}`. The result gives the TSX filename and named export for each distinct component in selection order, plus combined dependencies and license notices. |
| `read_resource` | Read a manifest or project resource by `uri` in pages. Each result contains `text` or a base64 `blob`, plus the next cursor. |
| `read_resources` | Read 1–32 ordered URIs in one call. The pages share a single file-byte budget. |
| `get_design_system_prompt` | Pass `{"format":"compact"}` for the gallery’s Markdown rules. Omit `format` or use `"full"` to list all allowed entries as well. |
| `get_asset_code` | For an allowed or favorite `slug`, read metadata and TSX. Set `mediaMode` to `"shared"` to fetch images separately. Supply `pageBytes` for a source page or `cursor` to resume. A project ban returns a tool error on both full and paged reads. |
| `curate_assets` | Apply the JSON object from `vibe-dict diff --json` or supply explicit status changes. An empty list makes no changes. |
| `list_presets` | List gallery preset IDs with their favorite and banned slugs. |
| `preview_preset` | Pass an `id` to read the proposed changes and their `revision`. |
| `apply_preset` | Pass an `id` to replace both lists for the installed catalog. Supply the preview's `revision` as `expectedRevision` to check the reviewed changes. |
| `toggle_favorite` | `slug` adds or removes a favorite. Use `curate_assets` with `to: "allowed"` to restore a banned asset first. |
| `ban_asset` | `slug` bans an asset, removes its favorite status, and saves the change. |

To install a shortlist through MCP, pass the rows from `search_assets` (include the `slug` field) to `get_install_manifest`. The tool checks current project bans and verifies the selected snippets and notices. For each entry in `components` and `notices`, read its `uri` with `resources/read` and save `contents[0].text` at its `file` relative to your component directory. Images are embedded in the TSX. Use `vibe-dict audit --out <dir> --require-from shortlist.json --require-notices` to check the installed files.

To install shared images, pass `"mediaMode":"shared"` alongside `assets` in the manifest request. Read each URI in the top-level `media` array once and base64-decode `contents[0].blob` into its `file` under the component directory. Save the TSX from the component URIs in that same manifest. It references `./media/`, matching `vibe-dict add --shared-media`.

For an incremental install, set `"includeIntegrity":true` on `get_install_manifest`. Each component, notice and shared image includes its destination size in `bytes` and its lowercase hexadecimal `sha256`. Skip files whose local bytes match. For missing or changed files, read the URI and verify the UTF-8 text or base64-decoded image bytes before saving. The component digest covers the TSX in the requested media mode.

For a batch download, call `read_resources` with the next 1–32 manifest URIs in `uris`. Set `pageBytes` on each call to budget the total file bytes before encoding (default 8192, minimum 4). Append each entry in `contents` at its `page.offset`, encoding `text` as UTF-8 or decoding each `blob` from base64. Remove the first `completed` URIs from your queue. If the last entry has a non-null `page.nextCursor`, pass it as `cursor` to resume the first remaining URI. Repeat until the queue is empty. An error returns no pages, so keep your previous offsets.

In a client that exposes only tools, call `read_resource` with a manifest URI, for example `{"uri":"vibe://components/masonry-layout.tsx?media=shared"}`. Append each `text` page as UTF-8. For an image, decode each `blob` separately from base64 and append the decoded bytes. Pass the same `uri` and the returned `page.nextCursor` as `cursor` until it is `null`. Pages default to 8192 file bytes. Set `pageBytes` on the first call for a different size (minimum 4). Each call checks current access and file contents. If the content changes mid-read, start the file again and verify it against a fresh manifest.

For large components, call `get_asset_code` with `{"slug":"chat-starter","pageBytes":8192}`. Append the returned `code` string as-is. For each subsequent call, send the same slug and the previous `page.nextCursor` as `cursor`. Stop at `null`. Each page contains up to the requested number of UTF-8 source bytes (minimum budget 4). Metadata and JSON encoding add to the response size. The cursor keeps the byte budget and can be retried across server restarts. If the source changes, discard the partial result and start a new read.

To inspect an image-heavy component, call `get_asset_code` with `{"slug":"masonry-layout","mediaMode":"shared"}`. The response includes the TSX, its destination `file`, and a `media` array with each image’s path, byte count, MIME type and URI. To run the component, save the TSX at `file`, call `resources/read` for each image URI, and base64-decode `contents[0].blob` into the corresponding media file. The paths match a CLI `--shared-media` kit. A page cursor remembers the media mode. Omitting the mode on a new read returns the standalone TSX with images embedded.

When copying a component from MCP, save its license notices alongside the source. In either media mode, `get_asset_code` returns a `notices` array. For each distinct `uri`, call `resources/read` and save `contents[0].text` as UTF-8 at the relative `file` path. Components share the same URI for each notice, so a batch needs only one read per distinct notice. For example, `token-input` includes the dictionary MIT, BoardUI MIT and Token Input Apache 2.0 notices.

## Verifying a contribution

For the complete path from a new catalog entry to its downloadable component, follow the [contribution guide](CONTRIBUTING.md).

```mermaid
flowchart LR
    catalog["catalog.json"] --> gallery["Gallery"]
    catalog --> tools["CLI and MCP"]
    registry["Demo registry"] --> preview["Live preview"]
    packs["Lazy demo packs"] --> preview
    catalog --> generator["Snippet generator"]
    registry --> generator
    packs --> generator
    generator --> snippets["public/snippets/*.json"]
    snippets --> code["Gallery Code tab"]
    snippets --> tools
```

Register a demo with its pack in `src/demos/`. For example, `apple(m => m.AppleControlCenter)` selects the same export for the live preview and the snippet generator. The gallery requests the pack when a card approaches the viewport and reuses it in the expanded preview and curation deck.

BoardUI previews load in eight groups. A checkbox shares the form controls pack, while charts and chat load when their own cards approach the viewport. To check the production import graph locally, run `npm run build -- --manifest` and `node scripts/verify-preview-packs.mjs dist`. The Pages workflow runs the same check.

After `npm ci`, run `npm run verify`. It first regenerates the expected snippets in memory and compares each file in `public/snippets/` byte for byte. To run just this read-only check, use `node scripts/generate-snippets.mjs --check`. To fix stale, missing, or orphaned exports, run the same command without `--check` and review the diff.

The suite also checks catalog IDs and slugs, gallery registrations, and literal external image URLs. It compiles and imports every standalone TSX outside the gallery source tree. For studio demos it compares initial React markup with the gallery, including brand styles and embedded media, and checks the gallery keyframes required by rendered animation utilities. It compares the Apple Control Center source returned by CLI and MCP, then checks that a favorite saved by MCP is visible to the CLI. The smoke tests also cover nested project lookup, conflicting slug and numeric entries, repeated initialization, and writes against locked or invalid libraries. They use temporary preferences.

Large raster images can have a smaller WebP for embedding in standalone TSX. The generator uses `scripts/snippet-media/<original filename>.<SHA-256 of original bytes>.webp` for images larger than 16 KiB when that file exists. Otherwise it embeds the original bytes. To refresh a preview after replacing a photo, encode it with `cwebp -quiet -q 72 -resize 480 0 INPUT -o OUTPUT`, save it under the new digest, and remove the old preview. Normal generation and verification use the committed bytes and require only the project dependencies.

修改演示后先运行 `node scripts/generate-snippets.mjs` 同步源码，再运行 `npm run verify` 和 `npm run build`。GitHub Pages 在发布前执行同一套校验。

## GitHub Pages

Set the Pages source to **GitHub Actions** in repository settings. Pull requests targeting `main` build and verify the gallery under `/vibe-dictionary/`. Pushes to `main` and manual workflow runs build with the configured Pages path, verify the artifact and deploy it. The CLI and MCP server run locally. [Online gallery](https://dedarek.github.io/vibe-dictionary/)

## License and attribution

Project code uses the [MIT license](LICENSE). The vendored BoardUI components carry Mertcan Dundar Esmergul’s [BoardUI MIT notice](src/boardui/LICENSE). The token-input sources credit Vercel and identify the files adapted under [Apache-2.0](src/boardui/components/base/token-input/LICENSE). Include the applicable notices when redistributing source or standalone TSX. [BoardUI upstream](https://github.com/BoardUI/boardui)
