# Changelog

## Unreleased

- Add `--print-undo` to a CLI curation batch or request `includeUndo` from MCP `curate_assets` to receive a plan that restores just the statuses changed by that call.

- `vibe-dict list --status deleted` lists project bans. Pass a filtered shortlist to `favorite`, `unfavorite`, `delete`, or `restore` with `--from <file|->`. Use `--dry-run --json` to review the changes before applying them with `curate`.

- `favorite`, `unfavorite`, `delete` and `restore` now apply multiple IDs or slugs atomically. Previously these commands ignored trailing arguments and could write preferences during a requested dry run. Use `--dry-run --json` to produce a reviewable plan for `vibe-dict curate`.

- `vibe-dict add --package-json ./package.json` checks the consuming app’s declared dependencies before copying components, images or licenses. The report identifies each missing package and the selected components that need it.

- `vibe-dict list` now rejects malformed filters before emitting a shortlist. Previously, a misspelled option or a trailing `--brand` could send the entire allowed catalog to a piped install or export.

- The Pages artifact ships 8,977,872 fewer bytes of image files. Eight retired images remain available in the source checkout under `scripts/media-archive/`.

- The gallery's portrait, abstract artwork and watch photos now use full-resolution progressive JPEGs. Loading all three transfers 836 KB, down from 2.44 MB.

- The MCP prompt picker offers current project rules and a component implementation brief. Slug completion searches the permitted catalog and respects changes to project bans.

- `vibe-dict audit --exact` detects stale catalog components and unrecognized top-level TSX files in a dedicated installation directory. Use a verified kit, a shortlist or project favorites to define the expected set.

- `vibe-dict audit --require-kit` checks an app's installed components against a received directory, ZIP or tarball. It reports missing components in kit order and verifies referenced images and required licenses.

- `vibe-dict add --kit` installs components directly from a verified gallery ZIP, CLI tarball, ZIP or kit directory. It honors receiving-project bans and supports dry runs, shared images and reviewed shortlists.

- Recipients can pass `--from shortlist.json` to `verify-kit` to check a directory, ZIP or tarball against their reviewed component order. The command reports the first differing position and accepts a shortlist on stdin.

- Run `vibe-dict verify-kit ./vibe-design-kit.zip` to check a gallery download or CLI ZIP against the local dictionary and receiving project’s bans before extraction.

- Recipients can run `vibe-dict verify-kit ./design-kit.tgz` before installing a tarball from `export-kit`. It compares the enclosed files in memory and reports project bans.

- `vibe-dict verify-kit <dir>` lets recipients check an extracted design kit against the local dictionary and their project bans using the selection and format enclosed in the kit.

- `export-kit --component-styles` adds a Tailwind v4 stylesheet import per selected slug to npm kits. Apps can generate utilities for the components they render.

- MCP clients can download several sources, images and notices per call with `read_resources`, sharing one byte budget and resuming a partial file by cursor.

- `export-kit --lazy` adds a typed `react/lazy` entry to npm kits. Apps can look up a selected slug and load its component on demand.

- `export-kit --package-name @studio/layout` gives a curated npm kit its own import path so multiple kits can be installed in one app. Directory, ZIP and tarball exports support named packages and byte-for-byte checks.

- Shared-media npm kits use static image imports so Vite can pre-bundle components re-exported by another package and resolve their local images.

- `vibe-dict export-kit --tarball` writes a local npm-installable `.tgz` from favorites or a ranked shortlist. It supports shared images and byte-for-byte verification.

- The offline CLI can export favorites or a shortlist to a ZIP with `export-kit --zip`. Shared images and private npm package files use the same layout as directory exports.

- Gallery cards share one viewport observer. Each demo loads within 500 px of the viewport, and filtering releases pending cards from observation.

- Tool-only MCP clients can install components, shared images and license notices through `read_resource`. Its byte-limited pages resume with a cursor and recheck the resource on each read.

- MCP install manifests accept `includeIntegrity: true` to report the byte count and SHA-256 of each installable file. Clients can skip matching files and verify individual repairs in either media mode.

- MCP install manifests support `mediaMode: "shared"`. Each distinct image has one download URI, and the TSX uses the same relative paths as `vibe-dict add --shared-media`.

- MCP `get_install_manifest` accepts a search shortlist and returns source and license resource URIs, destination filenames, named exports and combined dependency names in one call.

- `vibe-dict export-kit --from` packages a ranked search result from a file or stdin, including shared-media and private npm kits. The same shortlist works with `--check`.

- `vibe-dict export-shadcn --from` accepts a ranked shortlist from a file or stdin for block and registry exports, including `--check`. Both formats enforce current project bans.

- `vibe-dict audit --require-from shortlist.json` checks that every component in a saved search result is installed. CI can also pipe the list through stdin and read the missing filenames from `missingRequested`.

- `vibe-dict add --from shortlist.json` installs a saved JSON search result in rank order. Use `--from -` to pipe `list --fields slug` directly into the installer.

- `vibe-dict audit` now checks packaged snippets and required notice references against the SHA-256 manifest, catching matching edits in the package and project.

- Design kit and shadcn exports verify source snippets and license notices against the packaged SHA-256 manifest, including during `--check`. The gallery also verifies each shadcn item it builds or serves in development.

- MCP verifies packaged source, shared images and license text against the local SHA-256 manifest on read. Missing or changed files produce an error with the affected path.

- `vibe-dict add` verifies selected snippets and required license notices against the packaged SHA-256 manifest before it creates or replaces any files.

- Offline `vibe-dict doctor` checks every packaged snippet and license notice against the archive's SHA-256 manifest. It can now identify edits that still parse as valid component JSON.

- The gallery and its default Apple previews share a smaller Lucide icon bundle. Opening GitHub Pull Request Checks loads the remaining shared icons on demand.

- The settings plan card uses a 1280 px WebP, reducing the artwork download from 7.3 MiB to 430 KiB. Its WebGL flame pauses offscreen and shows a still frame when reduced motion is enabled.

- MCP `get_asset_code` lists each component's license notices. Clients can read each distinct notice once via `resources/read` and save it at the same relative path used by the CLI installer.
- `vibe-dict audit --require-notices` verifies the license files shipped by `add` and reports which installed components require each missing or changed notice.
- `vibe-dict add` accepts multiple IDs or slugs in one offline install. The CLI checks the full selection for bans and file conflicts and reports its combined dependencies.
- Offline `vibe-dict add` installs the same license notices as the shadcn registry. Batch installs share one copy of each applicable notice and check for conflicts before writing components.

- `vibe-dict audit --require-favorites` reports missing favorite components and exits 1 when a project has a partial favorites install.

- `vibe-dict add --favorites` installs all project favorites into an existing app directory in one command, with batch conflict checks and optional shared images.

- `vibe-dict add --shared-media` installs individual components with reusable local images inside the output directory. Dry runs list each image and `audit` verifies its bytes.

- The gallery compresses design kit ZIP downloads with native DEFLATE when available. The extracted files match the offline CLI export.

- CLI `list --fields` and MCP `list_assets` and `search_assets` return selected fields. A query can retrieve slugs, design prompts and dependency names together without opening any component source.

- `vibe-dict export-shadcn --check` verifies a local block or static registry against current project favorites and reports stale item files that remain installable by URL.

- `vibe-dict audit --package-json <file>` checks the dependencies of installed catalog components. Its CI report groups missing package declarations by name and lists the affected slugs and dictionary version ranges.

- CLI `list --package-json <file>` and MCP `availableDependencies` on list and search find components by the package names a project already declares. The offline index is generated from the standalone snippets and checked by `doctor`.

- Production builds load single-consumer Lucide icons with their components. The gallery and preview packs share icons used by multiple modules.

- CLI `list --count-by` and MCP `list_assets` and `search_assets` can return brand, category or tag counts for a filtered selection. MCP search also accepts exact brand, category and tag filters.

- The Pages artifact includes a downloadable offline CLI and MCP installer with all catalog snippets. CI stages the tarball it installed and tested.

- MCP `get_asset_code` supports `mediaMode: "shared"` for reading TSX separately from its images. Each image is available as a project-checked binary resource.

- `vibe-dict export-shadcn <dir> --registry` creates a static index and an individually installable shadcn item for each project favorite. Banned assets are excluded from both.

- `vibe-dict export-kit <dir> --package` creates a private npm package with a TSX import path per favorite, dependency ranges and a Tailwind v4 source registration stylesheet.

- The gallery can download a design-kit ZIP containing favorited components, project rules, preferences and licenses. Extracted kits can be verified with the CLI.

- Added `vibe-dict diff <library.json> --json` to turn a gallery or design-kit snapshot into a reviewable batch for CLI `curate` or MCP `curate_assets`.

- Standalone previews load a compact component index. The gallery shares that index and loads descriptions, search terms and design prompts in its own entry.

- `vibe-dict export-kit <dir> --check` verifies a complete embedded or shared-media kit against current project curation and reports missing, changed, unexpected or wrong-type paths for CI.

- `vibe-dict export-kit <dir> --shared-media` stores each distinct image once across favorites. The installed-component audit also checks those image files.

- Fixed missing animations in standalone Shimmer Button, Marquee Cards, Aurora, Flowing Menu and Scroll Velocity exports. CI now imports every compiled TSX file and compares each studio demo’s initial React markup with its gallery component.

- Added 15 interactive VS Code, Ant Design and GitHub Primer studies with standalone TSX and three brand filters.

- Gallery, CLI and MCP searches share relevance ranking. The jump palette supports arrow-key selection and Enter focuses the chosen card.

- MCP resource pickers can attach current project rules and favorited TSX. A resource template exposes every allowed component by slug and respects bans on each read.

- `vibe-dict sync-rules AGENTS.md` keeps a marked section of project instructions in sync with favorites and bans. CI can check for drift with `--check`.

- The offline CLI and MCP can list, preview and apply all five gallery presets. A reviewed change list can be applied atomically with its revision.

- `vibe-dict export-shadcn <file.json>` bundles project favorites into a single shadcn registry block with named export instructions, versioned dependencies and license notices.

- MCP clients can filter search results by curation status and read a component’s design prompt with `get_asset_details`. Project bans now block both full source reads and subsequent pages from an existing cursor.

- Gallery cards link to shareable Preview and Code tabs. Direct links respect local bans, and browser Back returns to the filtered gallery.

- Expanded gallery previews support desktop and mobile browser widths and retain interaction state across width and Code tab changes.

- Vite and the Pages build serve a shadcn registry at `r/registry.json`. Each item installs the standalone TSX under the project’s components alias with its dependencies and license notices.

- `vibe-dict export-kit <dir>` exports favorited TSX, a dependency and named-export manifest, design rules, portable preferences, and license notices to a new directory.
- The standalone export check now enables implicit-any and unused-declaration errors and verbatim module syntax. The Chat Starter demo’s local message and transport types compile under those settings.

- `vibe-dict audit [--out <dir>] [--json]` checks installed components against their packaged TSX and the project's current bans. It reports local differences and banned copies in one read-only pass.

- Standalone BoardUI styles follow the gallery’s `.dark` theme and Tailwind state order. Pressed and disabled secondary buttons keep their intended colors under the pointer.

- CLI `curate` and MCP `curate_assets` set multiple favorites, bans or restorations in one transaction. Batches support expected statuses and skip completed changes on retry.

- CLI `prompt --compact`, MCP `get_design_system_prompt` with `{"format":"compact"}`, and gallery rule exports share the same Markdown. Generated agent skills now request this shorter prompt.

- Search across catalog fields with multiple terms or jump to an exact ID such as `#403` in the gallery, command palette, CLI and MCP.

- MCP `get_asset_code` supports UTF-8 source pages for large snippets. Pass `pageBytes` to start and `cursor` to resume. Cursors detect source changes between reads.

- CLI `add` preserves edited components, skips identical files, and prints the named import and dependencies. Use `--dry-run --json` to preview installation or `--force` to replace an edited file.

- Gallery curation preserves concurrent CLI, MCP and browser edits to different assets. Conflicting edits reload the latest selection, and failed writes are visible in the gallery.

- `npm pack` creates an offline CLI/MCP distribution with the catalog, standalone snippets and license notices. The tools install with zero runtime dependencies and keep curation in the consumer project.
- `vibe-dict doctor [--json]` checks the installed catalog, packaged snippets and active project preferences, and reports file-level diagnostics for local tools and CI.
- Pull requests to `main` now run the catalog, standalone TSX, CLI/MCP and production Pages checks. Verification identifies any authentic case whose typed pack entry differs from the public catalog.
- Added Chinese and English entry points, asset contribution instructions, issue and PR templates, and project and vendored license files.

## Earlier changes

- Added 15 interactive Figma, Notion and Stripe studies, bringing the authentic collection to 45 cases across nine brand groups.
- Split BoardUI previews into eight on-demand groups. Opening Checkbox now loads 311,587 uncompressed bytes of JavaScript in the recorded production comparison, down from 1,648,538.
- The gallery, CLI and MCP now share per-asset TSX exports. Project-local preferences, paginated catalog queries and downloadable agent rules support reusing a curated library outside the gallery.

Per-iteration measurements and verification results are in the [overnight log](OVERNIGHT_LOG.md).
