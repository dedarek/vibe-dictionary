import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { Check, Copy, File as FileIcon, Plus, X } from 'lucide-react'

const studyStyles = `
.bt-study {
  color-scheme: light;
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  min-width: 0;
  color: var(--ink);
  font: 400 14px/1.45 var(--font, system-ui, sans-serif);
  text-align: start;
  --radius: 10px;
  --control: 7px;
  --surface: light-dark(#fff, #202022);
  --soft: light-dark(#f2f2f3, #2c2c30);
  --ink: light-dark(#1a1a1a, #f4f4f5);
  --muted: light-dark(#56565f, #aaaab5);
  --line: light-dark(#d8d8db, #44444b);
  --accent: light-dark(#252525, #f4f4f5);
  --on-accent: light-dark(#fff, #171717);
  --selected: light-dark(#ededee, #36363a);
  --selected-ink: var(--ink);
  --good: light-dark(#067647, #62d999);
  --warning: light-dark(#875500, #ffca62);
  --bad: light-dark(#be2727, #ff8888);
  --shadow: 0 1px 2px #0000000a, 0 4px 12px light-dark(#15151a0d, #0005);
}
.dark .bt-study, [data-theme="dark"] .bt-study { color-scheme: dark; }
.light .bt-study, [data-theme="light"] .bt-study { color-scheme: light; }
.bt-study[data-family="apple"] {
  --font: -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif;
  --surface: light-dark(#fff, #1d1d1f);
  --soft: light-dark(#ededf0, #2c2c2e); --ink: light-dark(#1d1d1f, #f5f5f7);
  --muted: light-dark(#6e6e73, #a1a1a6); --line: light-dark(#d2d2d7, #48484a);
  --accent: light-dark(#0071e3, #2997ff); --on-accent: light-dark(#fff, #111);
  --selected: light-dark(#e4f2ff, #203e59); --selected-ink: var(--ink);
  --radius: 20px; --control: 12px;
}
.bt-study[data-family="google"] {
  --font: "Google Sans", Roboto, Arial, sans-serif;
  --surface: light-dark(#fff, #1e1f20);
  --soft: light-dark(#e9eef6, #282a2c); --ink: light-dark(#1f1f1f, #e3e3e3);
  --muted: light-dark(#444746, #c4c7c5); --line: light-dark(#c4c7c5, #545758);
  --accent: light-dark(#0b57d0, #a8c7fa); --on-accent: light-dark(#fff, #062e6f);
  --selected: light-dark(#d3e3fd, #334a72); --selected-ink: light-dark(#041e49, #d3e3fd);
  --radius: 24px; --control: 18px;
}
.bt-study[data-family="openai"] {
  --font: "OpenAI Sans", -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --surface: light-dark(#fff, #212121);
  --soft: light-dark(#f4f4f4, #2f2f2f); --ink: light-dark(#0d0d0d, #ececec);
  --muted: light-dark(#5d5d5d, #b4b4b4); --line: light-dark(#dedede, #454545);
  --accent: light-dark(#0d0d0d, #fff); --on-accent: light-dark(#fff, #0d0d0d);
  --radius: 16px; --control: 9px;
}
.bt-study[data-family="aws"] {
  --font: "Amazon Ember", "Helvetica Neue", Arial, sans-serif;
  --surface: light-dark(#fff, #192534);
  --soft: light-dark(#f4f4f4, #243344); --ink: light-dark(#16191f, #f2f8fd);
  --muted: light-dark(#414d5c, #b4c0cc); --line: light-dark(#c6c6cd, #526273);
  --accent: light-dark(#0972d3, #89bdee); --on-accent: light-dark(#fff, #0f1b2a);
  --selected: light-dark(#e9f2fc, #273d55); --selected-ink: var(--ink);
  --good: light-dark(#037f0c, #67d66c); --bad: light-dark(#d91515, #ff8d8d);
  --radius: 16px; --control: 18px;
}
.bt-study[data-family="tencent"] {
  --font: "Tencent Sans", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
  --surface: light-dark(#fff, #242424);
  --soft: light-dark(#f3f3f3, #303030); --ink: light-dark(#181818, #f3f3f3);
  --muted: light-dark(#5e5e5e, #bcbcbc); --line: light-dark(#dcdcdc, #505050);
  --accent: light-dark(#0052d9, #4582e6); --on-accent: light-dark(#fff, #10131a);
  --selected: light-dark(#ecf2fe, #253858); --selected-ink: light-dark(#003cab, #c4d9ff);
  --good: light-dark(#008858, #56d6a4); --radius: 6px; --control: 3px;
}
.bt-study[data-family="wechat"] {
  --font: -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif;
  --surface: light-dark(#fff, #191919);
  --soft: light-dark(#f7f7f7, #242424); --ink: light-dark(#191919, #ededed);
  --muted: light-dark(#666, #aaa); --line: light-dark(#dedede, #383838);
  --accent: #07c160; --on-accent: #082617;
  --selected: light-dark(#e6f8ef, #173729); --selected-ink: light-dark(#006b34, #75e0a6);
  --radius: 8px; --control: 8px;
}
.bt-study[data-family="linear"] {
  --font: Inter, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --surface: light-dark(#fff, #19191b);
  --soft: light-dark(#f2f3f5, #232326); --ink: light-dark(#17181c, #f7f8f8);
  --muted: light-dark(#62666d, #aaabb4); --line: light-dark(#e0e1e6, #36363c);
  --accent: light-dark(#5e6ad2, #a0a4ff); --on-accent: light-dark(#fff, #111124);
  --selected: light-dark(#ebecff, #2a2b43); --selected-ink: var(--ink);
  --radius: 8px; --control: 6px;
}
.bt-study[data-family="vercel"] {
  --font: "Geist", -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --surface: light-dark(#fff, #000);
  --soft: light-dark(#f2f2f2, #1a1a1a); --ink: light-dark(#171717, #ededed);
  --muted: light-dark(#666, #a1a1a1); --line: light-dark(#e5e5e5, #333);
  --good: light-dark(#087f5b, #45dec0); --radius: 8px; --control: 6px;
}
.bt-study *, .bt-study *::before, .bt-study *::after { box-sizing: border-box; }
.bt-study :where(h2, h3, p, ul, ol, dl, dd, pre, form) { margin: 0; }
.bt-study :where(ul, ol) { padding: 0; list-style: none; }
.bt-study :where(h2) { font-size: 20px; font-weight: 650; line-height: 1.2; letter-spacing: -.025em; }
.bt-study :where(h3) { font-size: 14px; font-weight: 650; }
.bt-study :where(button, select, input, textarea) { color: inherit; font: inherit; }
.bt-study :where(button, select) { cursor: pointer; }
.bt-study :where(button:disabled) { opacity: .5; cursor: default; }
.bt-study :where(:focus-visible) { outline: 2px solid var(--accent); outline-offset: 2px; }
.bt-study :where(svg) { flex: none; vertical-align: middle; }
.bt-study :where(code, pre, kbd) { font-family: "Geist Mono", ui-monospace, Menlo, monospace; font-size: .9em; }
.bt-panel { min-width: 0; padding: clamp(12px, 3.8cqi, 24px); color: var(--ink); background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); }
.bt-study > .bt-panel { width: 100%; box-shadow: var(--shadow); }
.h-full > .bt-study { max-height: 100%; overflow: auto; padding: 2px; }
.bt-stack { display: grid; gap: 12px; min-width: 0; }
.bt-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; }
.bt-between { justify-content: space-between; }
.bt-end { justify-content: flex-end; }
.bt-muted { color: var(--muted); }
.bt-good { color: var(--good); }
.bt-bad { color: var(--bad); }
.bt-warning { color: var(--warning); }
.bt-wrap { overflow-wrap: anywhere; }
.bt-number { font-variant-numeric: tabular-nums; }
.bt-button, .bt-field, .bt-select {
  min-height: 34px; border: 1px solid var(--line); border-radius: var(--control); background: var(--surface);
}
.bt-button {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 5px 10px; font-weight: 550; text-align: center; line-height: 1.2;
  transition: background-color 140ms, border-color 140ms, color 140ms;
}
.bt-button:hover:not(:disabled), .bt-select:hover { background-color: var(--soft); }
.bt-button[aria-pressed="true"], .bt-button[aria-current="page"] { background: var(--selected); color: var(--selected-ink); border-color: var(--accent); }
.bt-primary, .bt-primary:hover:not(:disabled) { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.bt-primary:hover:not(:disabled) { filter: brightness(.92); }
.bt-quiet { border-color: transparent; background: transparent; }
.bt-icon { width: 34px; padding: 0; flex: none; }
.bt-pill { border-radius: 999px; }
.bt-field, .bt-select { min-width: 0; max-width: 100%; padding: 6px 9px; }
.bt-field { width: 100%; }
.bt-toolbar .bt-field { flex: 1 1 135px; }
.bt-select { padding-inline-end: 7px; }
.bt-field::placeholder { color: var(--muted); opacity: 1; }
textarea.bt-field { resize: vertical; }
.bt-label { display: grid; gap: 5px; min-width: 0; }
.bt-tag {
  display: inline-flex; gap: 5px; align-items: center; width: fit-content; max-width: 100%;
  padding: 2px 7px; border: 1px solid var(--line); border-radius: var(--control);
  background: var(--soft); font-size: 12px; line-height: 1.45; overflow-wrap: anywhere;
}
.bt-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: currentColor; flex: none; }
.bt-split { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 18px; }
.bt-divider { padding-block-start: 10px; border-block-start: 1px solid var(--line); }
.bt-pre { max-width: 100%; overflow: auto; padding: 10px; border-radius: var(--control); background: var(--soft); white-space: pre-wrap; overflow-wrap: anywhere; }
.bt-table-wrap { width: 100%; overflow-x: auto; }
.bt-table { width: 100%; border-collapse: collapse; text-align: start; font-size: 13px; }
.bt-table th, .bt-table td { border-bottom: 1px solid var(--line); padding: 8px; text-align: start; }
.bt-table th { font-size: 12px; color: var(--muted); }
.bt-table tr:last-child td { border-bottom: 0; }
.bt-range { width: 100%; min-width: 0; accent-color: var(--accent); }
.bt-assets { padding: 4px 0; }
.bt-assets .bt-tag { white-space: normal; }
.bt-composer { border-radius: 28px; padding: 10px; box-shadow: 0 2px 8px #0000000d; }
.bt-composer textarea { width: 100%; min-height: 56px; padding: 6px 8px; border: 0; border-radius: 8px; resize: vertical; background: transparent; }
.bt-composer .bt-primary.bt-icon { margin-inline-start: auto; }
.bt-message { margin-inline-start: auto; max-width: 90%; padding: 8px 12px; background: var(--soft); border-radius: 18px; overflow-wrap: anywhere; }
.bt-disclosure summary { cursor: pointer; font-weight: 550; padding: 5px 0; }
.bt-disclosure[open] > summary { margin-bottom: 6px; }
.bt-list { display: grid; }
.bt-list > * + * { border-block-start: 1px solid var(--line); }
.bt-cell { width: 100%; min-height: 44px; padding: 8px 10px; background: transparent; border: 0; text-align: start; }
.bt-cell:hover { background: var(--soft); }
.bt-sheet-stage { isolation: isolate; position: relative; display: grid; padding: 0; overflow: hidden; background: var(--soft); }
.bt-sheet-stage > * { grid-area: 1 / 1; min-width: 0; }
.bt-sheet {
  z-index: 1; align-self: end; margin-top: 52px;
  background: var(--surface); border-radius: 16px 16px 0 0; box-shadow: 0 -4px 20px #0002;
  animation: bt-sheet-in 180ms ease-out;
}
.bt-sheet h3 { padding: 13px 16px; text-align: center; color: var(--muted); font-weight: 500; }
.bt-scrim { position: absolute; inset: 0; border: 0; background: #0006; cursor: pointer; }
@keyframes bt-sheet-in { from { transform: translateY(20px); opacity: .4; } }
.bt-sheet .bt-cell { background: var(--surface); border-block-start: 1px solid var(--line); text-align: center; }
.bt-sheet .bt-cell:hover { background: var(--soft); }
.bt-sheet .bt-cell:last-child { border-block-start: 6px solid var(--soft); }

.bt-bento { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 6px; }
.bt-spec {
  min-width: 0; min-height: 88px; display: flex; flex-direction: column; align-items: start; justify-content: center;
  gap: 4px; padding: clamp(9px, 2.8cqi, 18px); text-align: start; border: 1px solid transparent; background: var(--soft); border-radius: 14px;
}
.bt-spec:hover { border-color: var(--line); }
.bt-spec[aria-pressed="true"] { border-color: var(--accent); }
.bt-spec:first-child { grid-row: span 2; color: #f5f5f7; background: radial-gradient(ellipse at 30% 15%, #423b39, #101011 68%); }
.bt-spec:last-child { grid-column: 1 / -1; min-height: 64px; }
.bt-spec strong { font-size: clamp(16px, 5.5cqi, 38px); line-height: 1.04; letter-spacing: -.055em; overflow-wrap: anywhere; }
.bt-chip {
  display: grid; place-items: center; width: min(100%, 91px); aspect-ratio: 1;
  padding: 5px; margin-block-end: 4px; border-radius: 12%;
  background: linear-gradient(145deg, #171111, #372522 50%, #0c0c0e);
  border: 2px solid #cb9e79; box-shadow: inset 0 0 8px #f4b27959, 0 0 0 3px #0009, 0 6px 18px #0008;
}
.bt-chip strong { color: #f5d5b0; font-size: clamp(15px, 5cqi, 26px); }
.bt-spec-detail { padding-inline: 2px; }
.bt-island-screen {
  display: grid; align-content: start; justify-items: center; gap: 18px; min-height: 164px;
  color: #fff; border-radius: 27px;
  background: radial-gradient(ellipse at 83% 132%, #d78b56 0%, transparent 63%),
    radial-gradient(ellipse at 17% 132%, #c65e3e 0%, transparent 60%), linear-gradient(155deg, #120b16 8%, #2c1923 60%, #703632);
  box-shadow: inset 0 0 0 2px #f1c1a427, var(--shadow);
}
.bt-island-status { width: 100%; padding-inline: 5px; font-size: 12px; font-weight: 650; }
.bt-island {
  width: min(100%, 169px); color: #fff; background: #000; border: 1px solid #fff2; border-radius: 28px;
  overflow: hidden; box-shadow: 0 4px 14px #0006; transition: width 260ms cubic-bezier(.2,.75,.25,1);
}
.bt-island[data-expanded="true"] { width: min(100%, 350px); }
.bt-island-head { width: 100%; padding: 8px 12px; min-height: 42px; background: none; border: none; }
.bt-island :focus-visible { outline-color: #ffb340; outline-offset: -3px; }
.bt-island .bt-button { color: #fff; background: #27272a; border-color: #4a4a4e; }
.bt-island-main { padding: 2px 12px 12px; }
.bt-timer-art {
  display: grid; place-items: center; width: 25px; height: 25px; border-radius: 7px;
  color: #ffd5a0; background: linear-gradient(145deg, #a95221, #482319);
  box-shadow: inset 0 1px 1px #ffdab16b;
}
.bt-island-main .bt-button { border-radius: 50%; }
.bt-live { color: #ffb340; }
.bt-wave { display: inline-flex; align-items: center; gap: 2px; height: 17px; }
.bt-wave > i { width: 2px; height: var(--bar); background: currentColor; border-radius: 2px; }
.bt-wave[data-running="true"] > i { animation: bt-wave .65s ease-in-out alternate infinite; animation-delay: var(--delay); }
@keyframes bt-wave { to { transform: scaleY(.32); } }
.bt-control-center {
  background: linear-gradient(148deg, light-dark(#ffffffd9, #45464ad9), light-dark(#eeeff2d9, #28292dde));
  backdrop-filter: blur(22px) saturate(1.2);
}
.bt-control-tiles { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 8px; }
.bt-control-tiles .bt-button { min-height: 56px; justify-content: flex-start; text-align: start; }
.bt-control-tiles .bt-button[aria-pressed="true"] { border-color: var(--line); background: var(--surface); }
.bt-control-tiles svg { padding: 6px; width: 29px; height: 29px; border-radius: 100%; background: var(--soft); }
.bt-control-tiles [aria-pressed="true"] svg { background: #007aff; color: white; }
.bt-mac-range {
  appearance: none; display: block; width: 100%; height: 27px; margin: 0; border-radius: 18px;
  border: 1px solid var(--line); cursor: pointer;
  background: linear-gradient(to right, #fff var(--fill), light-dark(#d8d8dd, #505055) var(--fill));
}
.bt-mac-range::-webkit-slider-thumb { appearance: none; width: 25px; height: 25px; border-radius: 50%; background: #fff; box-shadow: 0 1px 4px #0005; }
.bt-mac-range::-moz-range-thumb { width: 25px; height: 25px; border: 0; border-radius: 50%; background: #fff; box-shadow: 0 1px 4px #0005; }
.bt-swatch { display: grid; place-items: center; width: 43px; height: 43px; border-radius: 50%; border: 2px solid transparent; background: transparent; }
.bt-swatch[aria-pressed="true"] { border-color: var(--accent); }
.bt-swatch > span {
  width: 35px; height: 35px; border-radius: 50%; border: 1px solid #0003;
  background: repeating-linear-gradient(100deg, #fff0 0 2px, #fff2 3px, #0001 4px),
    linear-gradient(150deg, var(--finish-shade), var(--finish-light) 32%, var(--finish-mid) 58%, var(--finish-shade));
  box-shadow: inset 0 1px 2px #fff8, inset 0 -2px 2px #0002;
}
.bt-storage { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 100px), 1fr)); gap: 6px; }
.bt-storage .bt-button { flex-direction: column; min-height: 53px; }
.bt-storage .bt-button[aria-pressed="true"] { background: var(--surface); box-shadow: inset 0 0 0 1px var(--accent); }
.bt-vision {
  position: relative; isolation: isolate; overflow: hidden; padding: clamp(12px, 4cqi, 26px);
  border-radius: 28px; background: #233b52;
}
.bt-vision-backdrop { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -1; }
.bt-vision-window {
  border-radius: 22px; padding: 16px 16px 29px;
  background: linear-gradient(150deg, light-dark(#ffffffb3, #505e6ba8), light-dark(#e2ecf591, #141f2dd6));
  border-color: #ffffff57; backdrop-filter: blur(22px) saturate(1.5);
  box-shadow: inset 0 1px 2px #fff5, inset 0 -1px 2px #13273345, 0 8px 20px #07122450;
}
.bt-vision-content { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 8px; }
.bt-vision-content li { display: grid; gap: 5px; min-width: 0; font-size: 12px; font-weight: 600; }
.bt-vision-content img { display: block; width: 100%; height: clamp(42px, 15cqi, 95px); object-fit: cover; border-radius: 9px; }
.bt-ornament {
  position: relative; width: fit-content; max-width: 100%; margin: -19px auto 0; padding: 3px;
  border: 1px solid #ffffff66; border-radius: 999px; background: light-dark(#f6fbffbd, #26313cbf);
  backdrop-filter: blur(20px) saturate(1.5); box-shadow: inset 0 1px 2px #ffffff45, 0 5px 13px #0004; gap: 3px;
}
.bt-ornament .bt-button { border-radius: 999px; }
.bt-ornament .bt-button[aria-current="page"] { background: light-dark(#fff9, #ffffff32); border-color: transparent; }

.bt-rail-layout { display: grid; grid-template-columns: 75px minmax(0, 1fr); padding: 0; overflow: hidden; }
.bt-rail { display: grid; gap: 10px; align-content: start; padding: 12px 4px; background: var(--soft); }
.bt-rail .bt-button { display: grid; justify-items: center; gap: 3px; min-height: 54px; font-size: 11px; padding: 1px; border: 0; background: none; }
.bt-rail .bt-button > span:first-child { display: grid; place-items: center; width: 56px; height: 32px; border-radius: 18px; }
.bt-rail .bt-button[aria-current="page"] > span:first-child { background: var(--selected); color: var(--selected-ink); }
.bt-rail-content { align-content: start; padding: clamp(10px, 4cqi, 22px); }
.bt-rail-content .bt-cell { overflow-wrap: anywhere; }
.bt-fab { min-height: 56px; padding-inline: 16px; border: 0; border-radius: 16px; color: var(--accent); background: var(--selected); box-shadow: 0 3px 8px #0002; justify-self: end; }
.bt-fab:hover:not(:disabled) { background: var(--selected); filter: brightness(.95); }
.bt-gemini { --composer-surface: light-dark(#f8fafd, #282a2c); }
.bt-gemini .bt-composer { background: var(--composer-surface); }
.bt-gemini .bt-composer .bt-button:not(.bt-primary), .bt-gems .bt-button { border-color: transparent; background: var(--soft); }
.bt-gemini .bt-composer .bt-button[aria-pressed="true"], .bt-gems .bt-button[aria-pressed="true"] { background: var(--selected); color: var(--accent); }
.bt-share { border-radius: 28px; }
.bt-share h2 { font-weight: 500; }
.bt-share .bt-select { border-color: transparent; }
.bt-share .bt-primary { padding-inline: 20px; }
.bt-avatar { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; flex: none; background: var(--selected); color: var(--selected-ink); }
.bt-avatar img { width: 100%; height: 100%; border-radius: inherit; object-fit: cover; }
.bt-share-person { flex: 1 1 160px; flex-wrap: nowrap; }
.bt-share-person small { display: block; overflow-wrap: anywhere; }
.bt-share-access { flex-wrap: nowrap; flex: 1 1 auto; }
.bt-share-copy .bt-button:not(.bt-primary) { color: var(--accent); }
.bt-material-chips .bt-button { min-height: 32px; border-radius: 8px; }
.bt-material-chips .bt-button[aria-pressed="true"], .bt-segments .bt-button[aria-pressed="true"] { border-color: var(--line); }
.bt-doc-icon { color: var(--accent); }
.bt-doc-icon[data-kind="Sheets"] { color: var(--good); }
.bt-segments { display: inline-flex; max-width: 100%; }
.bt-segments .bt-button { min-height: 40px; border-radius: 0; padding-inline: clamp(7px, 2cqi, 15px); }
.bt-segments .bt-button + .bt-button { margin-inline-start: -1px; }
.bt-segments .bt-button:first-child { border-radius: 22px 0 0 22px; }
.bt-segments .bt-button:last-child { border-radius: 0 22px 22px 0; }
.bt-segments .bt-button[aria-pressed="true"] { z-index: 1; }
.bt-ripple { position: relative; overflow: hidden; isolation: isolate; }
.bt-ripple::after { content: ''; position: absolute; z-index: -1; inset: 0; border-radius: inherit; background: currentColor; transform: scale(0); opacity: 0; }
.bt-ripple:active::after { transform: scale(1); opacity: .14; transition: transform 200ms, opacity 150ms; }
.bt-morph { display: inline-flex; width: 0; opacity: 0; margin-inline-end: -6px; transform: scale(.3); transition: width 160ms, opacity 160ms, transform 180ms, margin 160ms; }
[aria-pressed="true"] > .bt-morph { width: 15px; opacity: 1; margin: 0; transform: scale(1); }
.bt-overview h2 { color: light-dark(#174ea6, #a8c7fa); font-size: 17px; font-weight: 600; }
.bt-citations .bt-button { min-height: 28px; font-size: 12px; padding-inline: 8px; }
.bt-citations .bt-button[aria-pressed="true"] { border-color: transparent; }
.bt-overview .bt-panel { background: var(--soft); border-color: transparent; border-radius: 13px; padding: 12px; gap: 4px; }
.bt-overview a { color: var(--accent); font-weight: 600; }
.bt-overview .bt-disclosure-button { justify-self: start; color: var(--accent); }

.bt-chat .bt-composer { padding: 8px; border-radius: 27px; }
.bt-chat .bt-composer .bt-button { min-height: 34px; }
.bt-chat .bt-composer .bt-button[aria-pressed="true"] { background: var(--selected); border-color: var(--line); }
.bt-chat-model { min-height: 30px; padding: 2px 8px; border-radius: 999px; background: var(--soft); font-size: 12px; }
.bt-reasoning > .bt-disclosure > summary { color: var(--muted); font-size: 13px; }
.bt-reasoning > p { line-height: 1.6; }
.bt-timeline { display: grid; gap: 4px; padding-inline-start: 14px; border-inline-start: 1px solid var(--line); margin-inline-start: 7px; font-size: 13px; }
.bt-timeline > li { position: relative; }
.bt-timeline > li::before { position: absolute; content: ''; inset: 11px auto auto -18px; width: 7px; height: 7px; border-radius: 50%; background: var(--muted); border: 1px solid var(--surface); }
.bt-timeline summary { font-weight: 500; }
.bt-playground :is(h3, .bt-label) { font-size: 13px; font-weight: 550; }
.bt-playground textarea { line-height: 1.5; font-weight: 400; }
.bt-parameters { align-content: start; padding-inline-start: 13px; border-inline-start: 1px solid var(--line); }
.bt-parameters .bt-number, .bt-usage .bt-number {
  padding: 1px 6px; border-radius: 5px; background: var(--soft); font: 12px/1.6 ui-monospace, monospace;
}
.bt-range {
  appearance: none; height: 6px; margin: 7px 0; border-radius: 99px; cursor: pointer;
  background: linear-gradient(to right, var(--accent) var(--fill), var(--soft) var(--fill));
}
.bt-range::-webkit-slider-thumb {
  appearance: none; width: 15px; height: 15px; border: 1px solid var(--line);
  border-radius: 50%; background: var(--surface); box-shadow: 0 1px 4px #0003;
}
.bt-range::-moz-range-thumb {
  width: 13px; height: 13px; border: 1px solid var(--line);
  border-radius: 50%; background: var(--surface); box-shadow: 0 1px 4px #0003;
}
.bt-usage .bt-meter { height: 6px; }
.bt-usage .bt-select { justify-self: start; }
.bt-codex .bt-diff-count { font-weight: 650; }
.bt-codex-branch { padding: 3px 7px; border-radius: 5px; background: var(--soft); overflow-wrap: anywhere; }
.bt-codex .bt-pre { padding: 0; }
.bt-codex .bt-pre span { display: block; padding: 4px 9px; background: color-mix(in srgb, currentColor 10%, transparent); }
.bt-codex .bt-tag.bt-good, .bt-usage .bt-tag.bt-good { background: color-mix(in srgb, var(--good) 10%, var(--surface)); border-color: transparent; }
.bt-meter { display: block; appearance: none; width: 100%; height: 8px; border: 0; border-radius: 8px; overflow: hidden; background: var(--soft); }
.bt-meter::-webkit-progress-bar { background: var(--soft); }
.bt-meter::-webkit-progress-value { background: var(--good); border-radius: 8px; }
.bt-meter::-moz-progress-bar { background: var(--good); border-radius: 8px; }
.bt-meter[data-warning="true"]::-webkit-progress-value { background: var(--warning); }
.bt-meter[data-warning="true"]::-moz-progress-bar { background: var(--warning); }

.bt-study[data-family="aws"] h2 { letter-spacing: -.02em; font-weight: 700; }
.bt-study[data-family="aws"] .bt-button:not(.bt-primary, .bt-quiet) { color: var(--accent); border-color: var(--accent); }
.bt-flash {
  display: grid; grid-template-columns: auto minmax(0,1fr) auto; align-items: start; gap: 9px;
  padding: 8px 7px 8px 12px; border-radius: 10px; background: var(--flash); color: var(--flash-ink, #fff);
}
.bt-flash > svg { margin-top: 4px; }
.bt-flash p { margin-top: 1px; }
.bt-flash .bt-icon { margin-top: -3px; }
.bt-flash .bt-button { color: inherit; }
.bt-flash .bt-button:hover { background: #0002; }
.bt-flash .bt-button:focus-visible { outline-color: var(--flash-ink, #fff); }
.bt-flash[data-level="info"] { --flash: light-dark(#0972d3, #144a7c); }
.bt-flash[data-level="success"] { --flash: light-dark(#037f0c, #095521); }
.bt-flash[data-level="warning"] { --flash: light-dark(#f2c94c, #e5b746); --flash-ink: #261b00; }
.bt-flash[data-level="error"] { --flash: light-dark(#d91515, #901d21); }
.bt-kv { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); column-gap: 10px; row-gap: 13px; }
.bt-kv > div { min-width: 0; }
.bt-kv > div:nth-child(-n+3):not(:first-child) { padding-inline-start: 8px; border-inline-start: 1px solid var(--line); }
.bt-kv dt { font-size: 12px; font-weight: 700; margin-bottom: 3px; }
.bt-kv dd { overflow-wrap: anywhere; }
.bt-arn { grid-column: 1 / -1; padding-top: 8px; border-top: 1px solid var(--line); }
.bt-arn code { flex: 1 1 180px; }
.bt-cloud-table .bt-table { min-width: 360px; }
.bt-cloud-table .bt-table th { box-shadow: inset -1px 0 var(--line); }
.bt-cloud-table .bt-table th:last-child { box-shadow: none; }
.bt-cloud-table .bt-table td:first-child { font-weight: 650; }
.bt-cloud-table .bt-table tr:hover td { background: var(--soft); }
.bt-cloud-table .bt-table td { white-space: nowrap; }
.bt-cloud-table .bt-tag { border-color: var(--accent); background: var(--selected); }
.bt-property-options { padding: 8px; border: 1px solid var(--line); border-radius: 10px; background: var(--soft); }
.bt-console { padding: 0; overflow: hidden; }
.bt-console-chrome { background: #232f3e; color: #fff; padding: 4px 10px; }
.bt-console-chrome .bt-button { color: white; }
.bt-console-chrome .bt-button:hover { background: #ffffff25; }
.bt-console-content { display: grid; grid-template-columns: minmax(0, 1fr); }
.bt-console-content[data-open="true"] { grid-template-columns: minmax(90px, 27%) minmax(0,1fr); }
.bt-console-content > nav { border-inline-end: 1px solid var(--line); padding: 7px; }
.bt-console-content > nav .bt-button { width: 100%; justify-content: start; text-align: start; font-size: 12px; border-radius: 5px; }
.bt-console-content > nav .bt-button[aria-current="page"] { border-color: transparent; color: var(--accent); }
.bt-console-main { padding: 9px 12px 16px; }
.bt-breadcrumb .bt-button { color: var(--accent); padding: 0 3px; }
.bt-iam-tabs { gap: 14px; border-bottom: 1px solid var(--line); }
.bt-study[data-family="aws"] .bt-iam-tabs .bt-button {
  border: 0; border-radius: 0; border-bottom: 3px solid transparent; background: transparent; color: var(--muted); padding-inline: 6px;
}
.bt-study[data-family="aws"] .bt-iam-tabs .bt-button[aria-pressed="true"] { border-bottom-color: var(--accent); color: var(--accent); }
.bt-policy .bt-pre { border: 1px solid var(--line); tab-size: 2; }
.bt-policy .bt-cell { padding-inline: 0; }
.bt-policy .bt-cell small { display: block; overflow-wrap: anywhere; }

.bt-tdesign .bt-table th { background: var(--soft); }
.bt-tdesign .bt-table th, .bt-tdesign .bt-table td { padding: 9px 8px; }
.bt-tdesign .bt-tag { border: 0; background: var(--selected); color: var(--selected-ink); }
.bt-tdesign .bt-tag.bt-good { color: var(--good); background: color-mix(in srgb, var(--good) 10%, var(--surface)); }
.bt-tdesign .bt-tag.bt-warning { color: var(--warning); background: color-mix(in srgb, var(--warning) 10%, var(--surface)); }
.bt-tdesign .bt-button { font-weight: 500; }
.bt-steps { display: grid; gap: 8px; }
.bt-step { display: grid; grid-template-columns: 25px minmax(0, 1fr); align-items: start; gap: 8px; position: relative; }
.bt-step:not(:last-child)::before { content: ''; position: absolute; inset: 24px auto -8px 11px; width: 1px; background: var(--line); }
.bt-step[data-state="done"]::before { background: var(--accent); }
.bt-marker { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; border: 1px solid var(--line); background: var(--surface); }
.bt-step[data-state="current"] .bt-marker { color: var(--on-accent); background: var(--accent); border-color: var(--accent); }
.bt-step[data-state="done"] .bt-marker { color: var(--accent); background: var(--selected); border-color: transparent; }
.bt-step > div { min-width: 0; }
.bt-step .bt-button { width: 100%; justify-content: space-between; min-height: 26px; padding: 3px 5px; }
.bt-step[data-state="current"] .bt-button > span:first-child { color: var(--accent); font-weight: 650; }
.bt-step .bt-button .bt-muted { font-size: 12px; }
.bt-step p { padding-inline: 5px; font-size: 13px; }
.bt-weui-cells { background: var(--surface); }
.bt-weui-cells .bt-cell, .bt-sheet .bt-cell { min-height: 51px; padding-inline: 15px; }
.bt-weui-cells .bt-avatar { border-radius: 7px; background: #07c160; color: #062d18; }
.bt-weui-action { color: var(--selected-ink); }
.bt-mini-header { min-height: 50px; padding: 7px 10px; gap: 5px; background: var(--surface); }
.bt-mini-service { width: calc(100% - 16px); padding: 13px 12px; margin: 6px 8px 8px; border: 1px solid var(--line); border-radius: 9px; background: var(--surface); text-align: start; }
.bt-mini-service .bt-avatar { border-radius: 9px; }
.bt-pickup { border: 0; padding: 0 13px 13px; }
.bt-pickup .bt-button[aria-pressed="true"] { color: var(--selected-ink); }
.bt-pickup .bt-primary { font-weight: 700; }
.bt-capsule { gap: 0; border: 1px solid var(--line); border-radius: 999px; padding: 1px 3px; }
.bt-capsule .bt-button { border-radius: 999px; min-height: 30px; width: 31px; }
.bt-capsule > span { width: 1px; height: 16px; background: var(--line); }
.bt-sheet::before { content: ''; display: block; width: 28px; height: 3px; margin: 6px auto 0; border-radius: 99px; background: var(--line); }
.bt-monitor-value { font-size: 27px; line-height: 1; letter-spacing: -.045em; }
.bt-spark { display: block; width: 100%; height: 78px; color: var(--accent); border-block-end: 1px solid var(--line); background: repeating-linear-gradient(0deg, transparent 0 calc(33.33% - 1px), var(--line) calc(33.33% - 1px) 33.33%); }
.bt-linear-issues > header { padding-bottom: 8px; border-bottom: 1px solid var(--line); }
.bt-linear-issues h2 { font-size: 14px; letter-spacing: -.01em; }
.bt-linear-done { color: var(--accent); }
.bt-issue { gap: 4px; padding: 3px; border-radius: 6px; background: var(--soft); }
.bt-issue .bt-icon { width: 28px; min-height: 28px; }
.bt-issue-title { flex: 1 1 125px; text-align: start; justify-content: flex-start; padding-inline: 4px; }
.bt-issue > .bt-button:last-child { min-height: 25px; padding: 3px 6px; font-size: 12px; }
.bt-issue .bt-icon[aria-pressed="true"] { border-color: transparent; color: var(--accent); }
.bt-keys { gap: 3px; }
.bt-keys .bt-button { min-height: 30px; padding: 2px 4px; }
.bt-keys kbd, .bt-linear-filters kbd { min-width: 20px; padding: 2px 4px; border: 1px solid var(--line); border-radius: 4px; text-align: center; background: var(--soft); box-shadow: 0 1px var(--line); }
.bt-linear-filters .bt-button { min-height: 29px; font-size: 12px; }
.bt-linear-filters .bt-cell { min-height: 34px; padding-inline: 3px; }
.bt-board { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 8px; }
.bt-board > section { min-width: 0; background: var(--soft); padding: 8px; border-radius: var(--radius); overflow-wrap: anywhere; }
.bt-command { padding: 8px; box-shadow: var(--shadow); }
.bt-command .bt-button { justify-content: flex-start; }
.bt-vercel-title { font-size: 16px; letter-spacing: -.03em; }
.bt-deploy-meta { padding: 9px; border-radius: 6px; background: var(--soft); font-size: 13px; }
.bt-deploy-meta .bt-dot, .bt-edge .bt-dot { color: light-dark(#00a87e, #45dec0); }
.bt-deploy-source { gap: 6px; }
.bt-deploy-source .bt-row { flex-wrap: nowrap; }
.bt-edge .bt-cell { padding-inline: 0; }
.bt-edge .bt-tag { border-color: transparent; }
.bt-edge .bt-region-code { border-radius: 5px; padding: 2px 5px; background: var(--soft); }
.bt-cli { position: relative; border: 1px solid var(--line); border-radius: 6px; background: var(--soft); }
.bt-cli-tabs { gap: 0; padding-inline: 7px; border-bottom: 1px solid var(--line); }
.bt-cli-tabs .bt-button, .bt-cli-tabs .bt-button[aria-pressed="true"] {
  border: 0; border-bottom: 2px solid transparent; border-radius: 0; background: transparent; color: var(--muted);
}
.bt-cli-tabs .bt-button[aria-pressed="true"] { border-bottom-color: var(--ink); color: var(--ink); }
.bt-cli-command { display: grid; grid-template-columns: minmax(0,1fr) auto; align-items: start; gap: 6px; padding: 6px 8px 6px 11px; }
.bt-cli-command > code { align-self: start; padding-block: 7px; }
.bt-cli-command > .bt-row:has(.bt-copy-fallback) { grid-column: 1 / -1; }
.bt-toast { width: fit-content; border: 1px solid var(--line); border-radius: 8px; padding: 7px 10px; background: var(--surface); box-shadow: var(--shadow); }
.bt-cli .bt-toast { position: absolute; inset: auto 4px calc(100% + 4px) auto; z-index: 1; }
.bt-copy-fallback { flex: 1 1 160px; }
.bt-sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@container (max-width: 350px) {
  .bt-split { grid-template-columns: minmax(0,1fr); gap: 10px; }
  .bt-parameters { padding-inline-start: 0; border-inline-start: 0; padding-block-start: 10px; border-block-start: 1px solid var(--line); }
  .bt-rail-layout { grid-template-columns: 59px minmax(0,1fr); }
  .bt-rail .bt-button > span:first-child { width: 45px; }
}
@media (pointer: coarse) {
  .bt-study :where(.bt-button, .bt-field, .bt-select) { min-height: 44px; }
  .bt-study .bt-icon { width: 44px; }
}
@media (prefers-reduced-motion: reduce) {
  .bt-study *, .bt-study *::before, .bt-study *::after { transition-duration: 0s !important; animation: none !important; }
}
`

type Family = 'apple' | 'google' | 'openai' | 'aws' | 'tencent' | 'wechat' | 'linear' | 'vercel'

export function Study({ family, children }: { family: Family; children: ReactNode }) {
  return (
    <div className="bt-study w-full" data-family={family}>
      <style href="big-tech-authentic-studies" precedence="default">{studyStyles}</style>
      {children}
    </div>
  )
}

export function IconButton({ label, children, onClick, pressed }: {
  label: string
  children: ReactNode
  onClick: () => void
  pressed?: boolean
}) {
  return (
    <button type="button" className="bt-button bt-quiet bt-icon" aria-label={label} title={label}
      aria-pressed={pressed} onClick={onClick}>
      {children}
    </button>
  )
}

export function CopyButton({ value, label, toast = false }: { value: string; label: string; toast?: boolean }) {
  const [result, setResult] = useState<'copied' | 'failed' | null>(null)
  const [feedbackId, setFeedbackId] = useState(0)

  useEffect(() => {
    if (result !== 'copied') return
    const timeout = window.setTimeout(() => setResult(null), 2700)
    return () => window.clearTimeout(timeout)
  }, [result, feedbackId, value])

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setResult('copied')
    } catch {
      setResult('failed')
    }
    setFeedbackId(id => id + 1)
  }

  return (
    <div className="bt-row">
      <button type="button" className={toast ? 'bt-button bt-quiet bt-icon' : 'bt-button'} aria-label={label}
        title={label} onClick={copy}>
        {result === 'copied' ? <Check size={14} /> : <Copy size={14} />}
        {!toast && (result === 'copied' ? 'Copied' : label)}
      </button>
      <span role="status" className={toast && result === 'copied' ? 'bt-toast' : 'bt-sr-only'}>
        {result === 'failed' && 'Clipboard unavailable. Copy from the text field.'}
        {result === 'copied' && 'Copied to clipboard'}
      </span>
      {result === 'failed' && <input className="bt-field bt-copy-fallback" aria-label="Copy text manually" readOnly
        value={value} onFocus={event => event.currentTarget.select()} />}
    </div>
  )
}

export function Tag({ tone, children }: { tone?: 'good' | 'warning' | 'bad'; children: ReactNode }) {
  return <span className={tone ? `bt-tag bt-${tone}` : 'bt-tag'}>{children}</span>
}

export function Toggle({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return <button type="button" className="bt-button" aria-pressed={active} onClick={onClick}>{children}</button>
}

export function Range({ label, value, onChange, min = 0, max = 100, step = 1, unit = '', mac = false, icon }: {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  unit?: string
  mac?: boolean
  icon?: ReactNode
}) {
  return (
    <label className="bt-label">
      <span className="bt-row bt-between">
        <span className="bt-row">{icon}{label}</span><span className="bt-number" aria-hidden="true">{value}{unit}</span>
      </span>
      <input className={mac ? 'bt-mac-range' : 'bt-range'} type="range" aria-label={label} aria-valuetext={`${value}${unit}`}
        min={min} max={max} step={step} value={value} onChange={event => onChange(Number(event.target.value))}
        style={{ '--fill': `${(value - min) * 100 / (max - min)}%` } as CSSProperties} />
    </label>
  )
}

export function Attachments({ files, setFiles }: { files: File[]; setFiles: (files: File[]) => void }) {
  if (!files.length) return null
  return (
    <div className="bt-row bt-assets">
      {files.map((file, index) => (
        <Tag key={`${index}-${file.name}`}>
          <FileIcon size={13} /><span className="bt-wrap">{file.name}</span>
          <IconButton label={`Remove ${file.name}`} onClick={() => setFiles(files.filter((_, position) => position !== index))}><X size={13} /></IconButton>
        </Tag>
      ))}
    </div>
  )
}

export function AttachButton({ onAttach }: { onAttach: (files: File[]) => void }) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <>
      <IconButton label="Attach files" onClick={() => input.current?.click()}><Plus size={19} /></IconButton>
      <input type="file" multiple hidden ref={input} onChange={event => {
        onAttach(Array.from(event.currentTarget.files ?? []))
        event.currentTarget.value = ''
      }} />
    </>
  )
}

export function LocalSheet({ title, open, close, children, content }: {
  title: string
  open: boolean
  close: () => void
  children: ReactNode
  content: ReactNode
}) {
  const sheet = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const headingId = useId()

  useEffect(() => {
    if (!open) return
    sheet.current?.focus()
    return () => {
      trigger.current?.focus()
    }
  }, [open])

  return (
    <div className="bt-panel bt-sheet-stage">
      <div className="bt-sheet-content" inert={open} onFocusCapture={event => {
        if (event.target instanceof HTMLElement) trigger.current = event.target
      }}>{content}</div>
      {open && (
        <>
          <button type="button" className="bt-scrim" tabIndex={-1} aria-label="Dismiss sheet" onClick={close} />
          <section role="dialog" aria-labelledby={headingId} className="bt-sheet" tabIndex={-1} ref={sheet}
            onKeyDown={event => {
              if (event.key === 'Escape') {
                event.stopPropagation()
                close()
              }
            }}>
            <h3 id={headingId}>{title}</h3>
            {children}
          </section>
        </>
      )}
    </div>
  )
}
