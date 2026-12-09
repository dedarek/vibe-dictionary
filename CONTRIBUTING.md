# Contributing to Vibe Dictionary

Use Node.js 22 and run `npm ci` from the checkout. Start the gallery with `npm run dev -- --port 5174`. The terminal prints the URL. [中文使用指南](README.zh-CN.md)

## Add an authentic case

1. Start with an interaction from the original product. Include a reference in the PR and describe one action a reviewer can take and the result they should see. Compare the density, control states and light/dark surfaces with [AppleControlCenter](src/demos/BigTechAuthenticCasesDemos.tsx).
2. Choose an unused positive ID and a unique lowercase kebab-case slug. Add a record to [catalog.json](src/data/catalog.json) in the `big-tech-authentic` category. Use the same metadata in [bigTechAuthenticPack.ts](src/data/bigTechAuthenticPack.ts). IDs persist in project preferences and slugs appear in imports and agent rules, so preserve both when editing an existing case.
3. Export the interactive component from its brand module. Register the slug and export in [BigTechAuthenticRegistry.tsx](src/demos/BigTechAuthenticRegistry.tsx), following `apple(m => m.AppleControlCenter)`. [DemoRegistry.tsx](src/demos/DemoRegistry.tsx) already includes that map. For a new brand, add its lazy pack, extend the pack’s brand type, and add the brand filter key and sidebar entry in [App.tsx](src/App.tsx).
4. Give the card the available width and let its contents set its height. Keep family tokens and case-specific CSS in the brand module so its lazy preview and standalone export carry the same light and dark styles. For photos, use `portraitPhoto`, `abstractArtwork` or `watchPhoto` from [studioImages.ts](src/data/studioImages.ts). Use CSS, SVG, Canvas or Lucide for drawn elements.
5. Run `node scripts/generate-snippets.mjs` and include the generated changes. Open the case from the sidebar, exercise the interaction in the card and expanded preview, and inspect Code. Check desktop/light and mobile/dark for clipping and reachable controls.

For an existing case, edit its original module and regenerate. For a non-brand demo, use its existing ID or pack registration in the main or community registry. BoardUI source mappings and preview registrations can point to different exports. Verify the public component named by the generated snippet.

The three studio photos have full-resolution masters in `scripts/studio-originals/`. The gallery serves progressive JPEGs from `public/images/`. To reproduce a gallery copy, run the following from the repository root with libjpeg-turbo. The Pages check budgets 900 KiB for the three photos together. Standalone snippets use the reviewed WebPs in `scripts/snippet-media/`, keyed by the SHA-256 of each public JPEG. When replacing a photo, regenerate and review its WebP too.

```sh
photo=portrait.jpg
djpeg -rgb "scripts/studio-originals/$photo" | cjpeg -quality 90 -sample 1x1 -optimize -progressive > "public/images/$photo"
```

Vite copies the entire `public/` directory into the Pages artifact. Retired gallery images live in `scripts/media-archive/`, organized by their former public paths. The Pages check catches archived originals copied back to those paths.

## Run the pull request checks

```sh
npm run build -- --manifest --base=/vibe-dictionary/
node scripts/verify-shadcn-registry.mjs dist /vibe-dictionary/
node scripts/verify-preview-packs.mjs dist
node scripts/verify-pages-media.mjs dist /vibe-dictionary/
node bin/vibe-dict.mjs stats
npm run verify -- --save-archive dist/downloads/vibe-dictionary.tgz
```

`verify` checks snippet freshness, catalog and registry coverage, authentic-pack metadata, image references, and CLI/MCP behavior. It compiles and imports every standalone TSX in a temporary consumer project. For studio demos it also renders both the export and its registered gallery component and compares their initial markup, accounting for embedded media and the stylesheet carried by the export. Keep gallery keyframes used by Tailwind animation utilities in the generated TSX. The production checks inspect the emitted import graph and resolve image paths against the built artifact.

For a local check, `npm run verify` discards its temporary npm package. The Pages workflow uses `--save-archive` to keep the same tarball that passed the offline install and CLI/MCP tests. Stage it after the Vite build, which clears `dist/`.

When reporting a failure, include the asset slug, action or command, and the actual result. A stale snippet can be regenerated. A metadata mismatch names the slug to compare in the catalog and typed pack. For visual changes, include the theme and viewport used to reproduce the behavior. [Issue templates](.github/ISSUE_TEMPLATE)

## Reusing source

Keep upstream copyright headers with copied source. Include the [project license](LICENSE) when sharing project code, the [BoardUI notice](src/boardui/LICENSE) with BoardUI code, and the [Apache license](src/boardui/components/base/token-input/LICENSE) with adapted token-input code. These notices also apply when sharing the corresponding generated TSX separately.
