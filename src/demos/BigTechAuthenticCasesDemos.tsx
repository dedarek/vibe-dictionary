import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, ReactNode } from 'react'
import {
  Archive, ArrowUp, BatteryFull, Bell, BellOff, Brain, Check, ChevronDown,
  ChevronRight, Circle, CircleAlert, CircleCheck, CircleDot, Clock, Code, Coffee,
  Copy, File as FileIcon, FileText, GitBranch, GitPullRequest, Globe, Image,
  Info, LayoutGrid, Link, List, LockKeyhole, Menu, Moon, MoreHorizontal, PanelTop, Pause, Pin, Play,
  Plus, RotateCcw, Search, Settings, ShieldCheck, SlidersHorizontal, Sun, Timer, TriangleAlert,
  Users, Volume2, Wifi, X,
} from 'lucide-react'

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

function Study({ family, children }: { family: Family; children: ReactNode }) {
  return (
    <div className="bt-study w-full" data-family={family}>
      <style href="big-tech-authentic-studies" precedence="default">{studyStyles}</style>
      {children}
    </div>
  )
}

function IconButton({ label, children, onClick, pressed }: {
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

function CopyButton({ value, label, toast = false }: { value: string; label: string; toast?: boolean }) {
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

function Tag({ tone, children }: { tone?: 'good' | 'warning' | 'bad'; children: ReactNode }) {
  return <span className={tone ? `bt-tag bt-${tone}` : 'bt-tag'}>{children}</span>
}

function Toggle({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return <button type="button" className="bt-button" aria-pressed={active} onClick={onClick}>{children}</button>
}

function Range({ label, value, onChange, min = 0, max = 100, step = 1, unit = '', mac = false, icon }: {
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

function Attachments({ files, setFiles }: { files: File[]; setFiles: (files: File[]) => void }) {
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

function AttachButton({ onAttach }: { onAttach: (files: File[]) => void }) {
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

function LocalSheet({ title, open, close, children, content }: {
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

const appleSpecs = [
  { label: 'Chip', value: 'M4 Pro', detail: 'Up to 14 CPU cores and 20 GPU cores.' },
  { label: 'Neural Engine', value: '16 cores', detail: 'A dedicated Neural Engine accelerates on-device machine learning.' },
  { label: 'Battery', value: 'Up to 22 hr', detail: 'Video streaming on the 14-inch MacBook Pro with M4 Pro.' },
  { label: 'Liquid Retina XDR', value: '1,600 nits', detail: 'Peak brightness for HDR content.' },
]

export function AppleSpecBento() {
  const [selected, setSelected] = useState(0)
  return (
    <Study family="apple">
      <section className="bt-panel bt-stack">
        <h2>MacBook Pro</h2>
        <div className="bt-bento" aria-label="MacBook Pro specifications" role="group">
          {appleSpecs.map((spec, index) => (
            <button className="bt-spec" key={spec.label} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
              {index === 0 ? <><span className="bt-chip"><strong>{spec.value}</strong></span><span>{spec.label}</span></> : <><span>{spec.label}</span><strong>{spec.value}</strong></>}
            </button>
          ))}
        </div>
        <p className="bt-spec-detail bt-muted" role="status">{appleSpecs[selected].detail}</p>
      </section>
    </Study>
  )
}

export function AppleDynamicIsland() {
  const [expanded, setExpanded] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [startedAt, setStartedAt] = useState<number | null>(() => Date.now())
  const [now, setNow] = useState(() => Date.now())
  const seconds = Math.floor((elapsed + (startedAt === null ? 0 : Math.max(0, now - startedAt))) / 1000)
  const clock = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
  const controls = useId()

  useEffect(() => {
    if (startedAt === null) return
    const timer = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(timer)
  }, [startedAt])

  function toggleTimer() {
    const time = Date.now()
    setNow(time)
    if (startedAt === null) {
      setStartedAt(time)
    } else {
      setElapsed(elapsed + time - startedAt)
      setStartedAt(null)
    }
  }

  function resetTimer() {
    const time = Date.now()
    setNow(time)
    setElapsed(0)
    if (startedAt !== null) setStartedAt(time)
  }

  return (
    <Study family="apple">
      <section className="bt-panel bt-island-screen" aria-label="Dynamic Island">
        <div className="bt-island-status bt-row bt-between" aria-hidden="true">
          <span>9:41</span><span className="bt-row"><Wifi size={13} /><BatteryFull size={18} /></span>
        </div>
        <div className="bt-island" data-expanded={expanded}>
          <button type="button" className="bt-island-head bt-row bt-between bt-live" aria-expanded={expanded}
            aria-controls={expanded ? controls : undefined} aria-label={expanded ? 'Collapse live activity' : 'Expand live activity'}
            onClick={() => setExpanded(!expanded)}>
            <span className="bt-timer-art" aria-hidden="true"><Timer size={17} /></span>
            <time className="bt-number" aria-label={`Elapsed time ${clock}`}>{clock}</time>
            <span aria-hidden="true" className="bt-wave" data-running={startedAt !== null}>
              {[7, 13, 9, 16, 7].map((height, index) => <i key={index} style={{ '--bar': `${height}px`, '--delay': `${index * -100}ms` } as CSSProperties} />)}
            </span>
          </button>
          {expanded && (
            <div id={controls} className="bt-island-main bt-row bt-between">
              <span>Studio timer</span>
              <div className="bt-row">
                <IconButton label={startedAt === null ? 'Resume timer' : 'Pause timer'} onClick={toggleTimer}>
                  {startedAt === null ? <Play size={16} /> : <Pause size={16} />}
                </IconButton>
                <IconButton label="Reset timer" onClick={resetTimer}><RotateCcw size={15} /></IconButton>
              </div>
            </div>
          )}
        </div>
      </section>
    </Study>
  )
}

export function AppleControlCenter() {
  const [wifi, setWifi] = useState(true)
  const [focus, setFocus] = useState(false)
  const [brightness, setBrightness] = useState(68)
  const [volume, setVolume] = useState(37)

  return (
    <Study family="apple">
      <section aria-label="Control Center" className="bt-panel bt-control-center bt-stack">
        <div className="bt-control-tiles">
          <Toggle active={wifi} onClick={() => setWifi(!wifi)}>
            <Wifi size={17} /><span>Wi-Fi<br /><small className="bt-muted">{wifi ? 'Studio' : 'Off'}</small></span>
          </Toggle>
          <Toggle active={focus} onClick={() => setFocus(!focus)}>
            <Moon size={17} /><span>Focus<br /><small className="bt-muted">{focus ? 'On' : 'Off'}</small></span>
          </Toggle>
        </div>
        <Range label="Display" icon={<Sun size={15} />} value={brightness} onChange={setBrightness} unit="%" mac />
        <Range label="Sound" icon={<Volume2 size={15} />} value={volume} onChange={setVolume} unit="%" mac />
      </section>
    </Study>
  )
}

const finishes = [
  { name: 'Natural Titanium', light: '#e2dcd2', mid: '#bcb3a6', shade: '#948b80' },
  { name: 'Desert Titanium', light: '#f6dfcc', mid: '#cda78f', shade: '#98715b' },
]
const storageOptions = [
  { capacity: '256 GB', price: 1199 },
  { capacity: '512 GB', price: 1399 },
  { capacity: '1 TB', price: 1599 },
]
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export function AppleStorePicker() {
  const [finish, setFinish] = useState(0)
  const [storage, setStorage] = useState(0)

  return (
    <Study family="apple">
      <section className="bt-panel bt-stack">
        <header className="bt-row bt-between"><h2>iPhone 16 Pro Max</h2><strong className="bt-number" aria-live="polite">{usd.format(storageOptions[storage].price)}</strong></header>
        <div className="bt-stack" role="group" aria-label="Finish">
          <h3>Finish · {finishes[finish].name}</h3>
          <div className="bt-row">
            {finishes.map((item, index) => (
              <button type="button" className="bt-swatch" key={item.name} aria-label={item.name} title={item.name}
                aria-pressed={finish === index} onClick={() => setFinish(index)}>
                <span style={{ '--finish-light': item.light, '--finish-mid': item.mid, '--finish-shade': item.shade } as CSSProperties} />
              </button>
            ))}
          </div>
        </div>
        <div className="bt-stack" role="group" aria-label="Storage">
          <h3>Storage</h3>
          <div className="bt-storage">
            {storageOptions.map((item, index) => (
              <Toggle key={item.capacity} active={storage === index} onClick={() => setStorage(index)}>
                <strong>{item.capacity}</strong><span>{usd.format(item.price)}</span>
              </Toggle>
            ))}
          </div>
        </div>
      </section>
    </Study>
  )
}

const visionPhotos = {
  portrait: `${import.meta.env.BASE_URL}images/portrait.jpg`,
  artwork: `${import.meta.env.BASE_URL}images/abstract-art.jpg`,
  watch: `${import.meta.env.BASE_URL}images/macro-watch.jpg`,
}
const visionDestinations = [
  { label: 'Library', icon: LayoutGrid, title: 'Spatial library', items: [['Portraits', visionPhotos.portrait], ['Abstract art', visionPhotos.artwork]] },
  { label: 'Explore', icon: Image, title: 'Explore in space', items: [['Watchmaking', visionPhotos.watch], ['Color studies', visionPhotos.artwork]] },
  { label: 'Sessions', icon: Clock, title: 'Recent sessions', items: [['Design review', visionPhotos.artwork], ['Studio session', visionPhotos.portrait]] },
]

export function AppleVisionOrnament() {
  const [tab, setTab] = useState(0)
  const destination = visionDestinations[tab]
  return (
    <Study family="apple">
      <div className="bt-panel bt-vision">
        <img className="bt-vision-backdrop" src={visionPhotos.artwork} alt="" />
        <section className="bt-panel bt-vision-window bt-stack" aria-live="polite">
          <h2>{destination.title}</h2>
          <ul className="bt-vision-content">
            {destination.items.map(([name, image]) => <li key={name}><img src={image} alt="" />{name}</li>)}
          </ul>
        </section>
        <nav className="bt-ornament bt-row" aria-label="Spatial library navigation">
          {visionDestinations.map(({ label, icon: Icon }, index) => (
            <button key={label} type="button" className="bt-button bt-quiet bt-icon" aria-label={label} title={label}
              aria-current={tab === index ? 'page' : undefined} onClick={() => setTab(index)}>
              <Icon size={18} />
            </button>
          ))}
        </nav>
      </div>
    </Study>
  )
}

const railDestinations = [
  { name: 'Notes', icon: FileText },
  { name: 'Archive', icon: Archive },
  { name: 'Settings', icon: Settings },
]

export function GoogleNavigationRail() {
  const [destination, setDestination] = useState('Notes')
  const [notes, setNotes] = useState(['Field observations'])
  const [composing, setComposing] = useState(false)
  const [draft, setDraft] = useState('')
  const [reminders, setReminders] = useState(true)

  return (
    <Study family="google">
      <div className="bt-panel bt-rail-layout">
        <nav aria-label="Notes navigation" className="bt-rail">
          {railDestinations.map(({ name, icon: Icon }) => (
            <button type="button" key={name} className="bt-button" aria-current={destination === name ? 'page' : undefined}
              onClick={() => { setDestination(name); setComposing(false) }}>
              <span><Icon size={19} /></span><span>{name}</span>
            </button>
          ))}
        </nav>
        <section className="bt-rail-content bt-stack">
          <h2>{destination}</h2>
          {destination === 'Notes' && (
            <>
              <ul className="bt-list">{notes.map((note, index) => <li className="bt-cell" key={index}>{note}</li>)}</ul>
              {composing ? (
                <form className="bt-stack" onSubmit={event => {
                  event.preventDefault()
                  if (!draft.trim()) return
                  setNotes([...notes, draft.trim()])
                  setDraft('')
                  setComposing(false)
                }}>
                  <label className="bt-label">Note title<input autoFocus className="bt-field" value={draft} onChange={event => setDraft(event.target.value)} /></label>
                  <button className="bt-button bt-primary" disabled={!draft.trim()}>Save note</button>
                </form>
              ) : (
                <button type="button" className="bt-button bt-fab" onClick={() => setComposing(true)}><Plus size={21} />New note</button>
              )}
            </>
          )}
          {destination === 'Archive' && <p className="bt-muted">No archived notes</p>}
          {destination === 'Settings' && <Toggle active={reminders} onClick={() => setReminders(!reminders)}>Note reminders</Toggle>}
        </section>
      </div>
    </Study>
  )
}

const gems = ['Writing editor', 'Brainstormer', 'Learning coach']
const geminiTools = ['Canvas', 'Deep Research'] as const

function GeminiSparkle({ size = 18 }: { size?: number }) {
  const gradient = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id={gradient} x1="2" y1="19" x2="22" y2="3" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2869ee" /><stop offset=".54" stopColor="#5589ee" /><stop offset="1" stopColor="#a477e4" />
        </linearGradient>
      </defs>
      <path fill={`url(#${gradient})`} d="M12 0c.85 7.15 4.85 11.15 12 12-7.15.85-11.15 4.85-12 12C11.15 16.85 7.15 12.85 0 12 7.15 11.15 11.15 7.15 12 0Z" />
    </svg>
  )
}

export function GoogleGeminiComposer() {
  const [gem, setGem] = useState('')
  const [mode, setMode] = useState<(typeof geminiTools)[number] | ''>('')
  const [files, setFiles] = useState<File[]>([])
  const [prompt, setPrompt] = useState('')
  const [sent, setSent] = useState<{ prompt: string; labels: string[] } | null>(null)

  return (
    <Study family="google">
      <section className="bt-panel bt-stack bt-gemini">
        <h2 className="bt-row"><GeminiSparkle size={23} />Gemini</h2>
        {sent && <div className="bt-message" role="status"><strong>{sent.prompt}</strong><div className="bt-row">{sent.labels.map((label, index) => <Tag key={index}>{label}</Tag>)}</div></div>}
        <form className="bt-panel bt-composer" onSubmit={event => {
          event.preventDefault()
          if (!prompt.trim() && !files.length) return
          setSent({ prompt: prompt.trim(), labels: [gem, mode, ...files.map(file => file.name)].filter(Boolean) })
          setPrompt('')
          setFiles([])
        }}>
          <textarea aria-label="Ask Gemini" placeholder="Ask Gemini" value={prompt} onChange={event => setPrompt(event.target.value)} />
          <Attachments files={files} setFiles={setFiles} />
          <div className="bt-row" role="group" aria-label="Composer tools">
            <AttachButton onAttach={items => setFiles([...files, ...items])} />
            {geminiTools.map(tool => <Toggle key={tool} active={mode === tool} onClick={() => setMode(mode === tool ? '' : tool)}>{tool}</Toggle>)}
            <button type="submit" className="bt-button bt-primary bt-icon bt-pill" aria-label="Send prompt" disabled={!prompt.trim() && !files.length}><ArrowUp size={18} /></button>
          </div>
        </form>
        <div className="bt-row bt-gems" role="group" aria-label="Gems">
          {gems.map(item => <Toggle key={item} active={gem === item} onClick={() => setGem(gem === item ? '' : item)}><GeminiSparkle size={13} />{item}</Toggle>)}
        </div>
      </section>
    </Study>
  )
}

export function GoogleWorkspaceShare() {
  const [open, setOpen] = useState(true)
  const [access, setAccess] = useState('Restricted')
  const [role, setRole] = useState('Viewer')
  const [memberRole, setMemberRole] = useState('Editor')
  const title = useId()

  return (
    <Study family="google">
      {open ? (
        <section role="dialog" aria-labelledby={title} className="bt-panel bt-share bt-stack" onKeyDown={event => {
          if (event.key === 'Escape') { event.stopPropagation(); setOpen(false) }
        }}>
          <div className="bt-row bt-between"><h2 id={title}>Share “Garden study”</h2><IconButton label="Close sharing" onClick={() => setOpen(false)}><X size={17} /></IconButton></div>
          <h3>People with access</h3>
          <div className="bt-row bt-between">
            <span className="bt-row bt-share-person">
              <span className="bt-avatar"><img src={`${import.meta.env.BASE_URL}avatars/aspen-lubin.webp`} alt="" /></span>
              <span>Jamie Lee (you)<small className="bt-muted">jamie@example.com</small></span>
            </span>
            <span className="bt-muted">Owner</span>
          </div>
          <div className="bt-row bt-between">
            <span className="bt-row bt-share-person">
              <span className="bt-avatar"><img src={`${import.meta.env.BASE_URL}avatars/kianna-vaccaro.webp`} alt="" /></span>
              <span>Mira Park<small className="bt-muted">mira@example.com</small></span>
            </span>
            <select className="bt-select" aria-label="Mira Park role" value={memberRole} onChange={event => setMemberRole(event.target.value)}>
              <option>Editor</option><option>Commenter</option><option>Viewer</option>
            </select>
          </div>
          <h3 className="bt-divider">General access</h3>
          <div className="bt-row bt-between">
            <span className="bt-row bt-share-access"><span className="bt-avatar" aria-hidden="true">{access === 'Restricted' ? <LockKeyhole size={16} /> : <Globe size={16} />}</span>
              <select className="bt-select" aria-label="General access" value={access} onChange={event => setAccess(event.target.value)}>
                <option>Restricted</option><option>Anyone with the link</option>
              </select>
            </span>
            {access !== 'Restricted' && (
              <select className="bt-select" aria-label="Link role" value={role} onChange={event => setRole(event.target.value)}>
                <option>Viewer</option><option>Commenter</option><option>Editor</option>
              </select>
            )}
          </div>
          <div className="bt-row bt-between bt-divider bt-share-copy">
            <CopyButton value="https://docs.example.com/document/garden-study" label="Copy link" />
            <button type="button" className="bt-button bt-primary" onClick={() => setOpen(false)}>Done</button>
          </div>
        </section>
      ) : <div className="bt-panel bt-row bt-between"><h2>Garden study</h2><button type="button" className="bt-button bt-primary" onClick={() => setOpen(true)}><Users size={16} />Share</button></div>}
    </Study>
  )
}

const libraryEntries = [
  { name: 'Design brief', kind: 'Docs', shared: true, starred: true },
  { name: 'Release notes', kind: 'Docs', shared: false, starred: true },
  { name: 'Roadmap', kind: 'Sheets', shared: true, starred: false },
  { name: 'Research log', kind: 'Sheets', shared: true, starred: true },
]

export function GoogleSegmentedFilters() {
  const [segment, setSegment] = useState('All')
  const [starred, setStarred] = useState(false)
  const [shared, setShared] = useState(false)
  const visible = libraryEntries.filter(item =>
    (segment === 'All' || item.kind === segment) && (!starred || item.starred) && (!shared || item.shared))

  return (
    <Study family="google">
      <div className="bt-panel bt-stack">
        <div className="bt-segments" role="group" aria-label="File type">
          {['All', 'Docs', 'Sheets'].map(item => (
            <button type="button" className="bt-button bt-ripple" key={item} aria-pressed={item === segment} onClick={() => setSegment(item)}>
              <span className="bt-morph"><Check size={15} /></span>{item}
            </button>
          ))}
        </div>
        <div className="bt-row bt-material-chips" role="group" aria-label="Filters">
          {[{ label: 'Starred', active: starred, change: setStarred }, { label: 'Shared', active: shared, change: setShared }].map(filter => (
            <button type="button" key={filter.label} className="bt-button bt-ripple" aria-pressed={filter.active} onClick={() => filter.change(!filter.active)}>
              <span className="bt-morph"><Check size={15} /></span>{filter.label}
            </button>
          ))}
        </div>
        <ul className="bt-list">
          {visible.map(item => <li className="bt-cell bt-row" key={item.name}><FileText size={16} className="bt-doc-icon" data-kind={item.kind} />{item.name}<span className="bt-muted">{item.kind}</span></li>)}
          {visible.length === 0 && <li className="bt-cell bt-muted">No matching files</li>}
        </ul>
      </div>
    </Study>
  )
}

const overviewSources = [
  { title: 'Solar energy basics', publisher: 'U.S. Department of Energy', excerpt: 'Photovoltaic materials convert sunlight into electricity.', href: 'https://www.energy.gov/eere/solar/solar-photovoltaic-technology-basics' },
  { title: 'Solar radiation', publisher: 'U.S. Department of Energy', excerpt: 'Cloud cover changes the amount and type of solar radiation reaching the surface.', href: 'https://www.energy.gov/eere/solar/solar-radiation-basics' },
]

export function GoogleAiOverview() {
  const [expanded, setExpanded] = useState(false)
  const [source, setSource] = useState(0)
  const current = overviewSources[source]

  return (
    <Study family="google">
      <section className="bt-panel bt-overview bt-stack">
        <h2 className="bt-row"><GeminiSparkle size={20} />AI Overview</h2>
        <p>Can solar panels work on cloudy days? Yes. Panels still produce electricity from diffuse daylight, with lower output under thick cloud cover.</p>
        <div className="bt-row bt-citations" aria-label="Citation sources" role="group">
          {overviewSources.map((item, index) => (
            <Toggle key={item.title} active={expanded && source === index} onClick={() => { setSource(index); setExpanded(true) }}><Link size={13} />{item.title}</Toggle>
          ))}
        </div>
        <button type="button" className="bt-button bt-quiet bt-disclosure-button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Hide sources' : 'Show sources'}<ChevronDown size={15} />
        </button>
        {expanded && (
          <article className="bt-panel bt-stack" aria-live="polite">
            <a href={current.href} target="_blank" rel="noreferrer">{current.title} · {current.publisher}</a>
            <p>{current.excerpt}</p>
          </article>
        )}
      </section>
    </Study>
  )
}

const chatTools = [
  { label: 'Search', icon: Globe },
  { label: 'Reason', icon: Brain },
  { label: 'Canvas', icon: PanelTop },
]

export function OpenAiChatComposer() {
  const [model, setModel] = useState('GPT-4o')
  const [activeTools, setActiveTools] = useState<string[]>([])
  const [prompt, setPrompt] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [sent, setSent] = useState<{ text: string; tags: string[] } | null>(null)

  function toggleTool(tool: string) {
    setActiveTools(previous => previous.includes(tool) ? previous.filter(item => item !== tool) : [...previous, tool])
  }

  return (
    <Study family="openai">
      <section className="bt-panel bt-stack bt-chat">
        <div className="bt-row">
          <h2>ChatGPT</h2>
          <select className="bt-select bt-chat-model" aria-label="ChatGPT model" value={model} onChange={event => setModel(event.target.value)}>
            <option>GPT-4o</option><option>GPT-4.1</option><option>o3</option>
          </select>
        </div>
        {sent && (
          <div className="bt-message" role="status">
            <p>{sent.text}</p>
            <div className="bt-row">{sent.tags.map((tag, index) => <Tag key={index}>{tag}</Tag>)}</div>
          </div>
        )}
        <form className="bt-panel bt-composer" onSubmit={event => {
          event.preventDefault()
          if (!prompt.trim() && !files.length) return
          setSent({ text: prompt.trim(), tags: [model, ...activeTools, ...files.map(file => file.name)] })
          setPrompt('')
          setFiles([])
        }}>
          <textarea aria-label="Message ChatGPT" placeholder="Ask anything" value={prompt}
            onChange={event => setPrompt(event.target.value)} onKeyDown={event => {
              if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault()
                event.currentTarget.form?.requestSubmit()
              }
            }} />
          <Attachments files={files} setFiles={setFiles} />
          <div className="bt-row">
            <AttachButton onAttach={items => setFiles([...files, ...items])} />
            {chatTools.map(({ label, icon: Icon }) => (
              <button type="button" key={label} className="bt-button bt-pill" aria-pressed={activeTools.includes(label)} onClick={() => toggleTool(label)}>
                <Icon size={14} />{label}
              </button>
            ))}
            <button type="submit" className="bt-button bt-primary bt-icon bt-pill" aria-label="Send message" disabled={!prompt.trim() && !files.length}><ArrowUp size={17} /></button>
          </div>
        </form>
      </section>
    </Study>
  )
}

const reasoningSummary = [
  { title: 'Defined the comparison', summary: 'Compared sun exposure by direction and time of day.' },
  { title: 'Checked the growing conditions', summary: 'Used the herbs’ preference for mild morning sun.' },
  { title: 'Summarized the result', summary: 'Recommended an east-facing window for the stated conditions.' },
]

export function OpenAiReasoningTrace() {
  return (
    <Study family="openai">
      <article className="bt-panel bt-stack bt-reasoning">
        <details className="bt-disclosure" open>
          <summary><Brain size={14} /> Thought for 12s</summary>
          <ol className="bt-timeline" aria-label="Example reasoning summary">
            {reasoningSummary.map(step => (
              <li key={step.title}>
                <details className="bt-disclosure">
                  <summary>{step.title}</summary><p className="bt-muted">{step.summary}</p>
                </details>
              </li>
            ))}
          </ol>
        </details>
        <p>An east-facing window gives your herbs gentle morning light while keeping them out of the hottest afternoon sun.</p>
      </article>
    </Study>
  )
}

export function OpenAiPlayground() {
  const [systemPrompt, setSystemPrompt] = useState('Write one short, practical suggestion.')
  const [userPrompt, setUserPrompt] = useState('How should I start a balcony herb garden?')
  const [temperature, setTemperature] = useState(0.7)
  const [tokens, setTokens] = useState(512)
  const [showRequest, setShowRequest] = useState(false)
  const request = {
    model: 'gpt-4.1-mini',
    input: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }],
    temperature,
    max_output_tokens: tokens,
  }

  return (
    <Study family="openai">
      <div className="bt-panel bt-stack bt-playground">
        <div className="bt-row bt-between"><h2>Playground</h2><Tag>gpt-4.1-mini</Tag></div>
        <div className="bt-split">
          <div className="bt-stack">
            <label className="bt-label">System<textarea className="bt-field" rows={2} value={systemPrompt} onChange={event => setSystemPrompt(event.target.value)} /></label>
            <label className="bt-label">User<textarea className="bt-field" rows={2} value={userPrompt} onChange={event => setUserPrompt(event.target.value)} /></label>
          </div>
          <div className="bt-stack bt-parameters">
            <h3>Parameters</h3>
            <Range label="Temperature" value={temperature} onChange={setTemperature} max={2} step={0.1} />
            <Range label="Max output tokens" value={tokens} onChange={setTokens} min={64} max={2048} step={64} />
            <button type="button" className="bt-button bt-primary" aria-expanded={showRequest} onClick={() => setShowRequest(!showRequest)}>
              <Code size={15} />{showRequest ? 'Hide request' : 'Preview request'}
            </button>
          </div>
        </div>
        {showRequest && <pre className="bt-pre" aria-label="Request JSON">{JSON.stringify(request, null, 2)}</pre>}
      </div>
    </Study>
  )
}

const usageRows = [
  { model: 'GPT-4.1', rpm: [364, 500], tpm: [24080, 30000] },
  { model: 'GPT-4.1 mini', rpm: [148, 500], tpm: [16400, 200000] },
]

export function OpenAiUsageMeter() {
  const [selected, setSelected] = useState(0)
  const { rpm, tpm } = usageRows[selected]

  return (
    <Study family="openai">
      <section className="bt-panel bt-stack bt-usage">
        <div className="bt-row bt-between"><h2>Rate limits</h2><Tag tone="good"><span className="bt-dot" />Usage tier 1</Tag></div>
        <select className="bt-select" aria-label="Usage model" value={selected} onChange={event => setSelected(Number(event.target.value))}>
          {usageRows.map(({ model }, index) => <option key={model} value={index}>{model}</option>)}
        </select>
        {[{ label: 'Requests per minute (RPM)', values: rpm }, { label: 'Tokens per minute (TPM)', values: tpm }].map(({ label, values }) => {
          const [used, limit] = values
          return (
            <label key={label} className="bt-label">
              <span className="bt-row bt-between">{label}<strong className="bt-number">{used.toLocaleString('en-US')} / {limit.toLocaleString('en-US')}</strong></span>
              <progress className="bt-meter" max={limit} value={used} data-warning={used / limit > 0.8} aria-label={label} />
            </label>
          )
        })}
      </section>
    </Study>
  )
}

export function OpenAiCodexTask() {
  const [draftOpen, setDraftOpen] = useState(false)
  const [draftTitle, setDraftTitle] = useState('Add keyboard navigation')
  const [savedTitle, setSavedTitle] = useState('')

  return (
    <Study family="openai">
      <section className="bt-panel bt-stack bt-codex">
        <div className="bt-row bt-between"><h2 className="bt-row"><GitPullRequest size={18} />Add keyboard navigation</h2><Tag tone="good"><CircleCheck size={14} />Checks passed</Tag></div>
        <div className="bt-row bt-between">
          <code className="bt-row bt-codex-branch"><GitBranch size={14} />codex/keyboard-nav</code>
          <code className="bt-row bt-diff-count" aria-label="42 additions, 11 deletions"><span className="bt-good">+42</span><span className="bt-bad">-11</span></code>
        </div>
        <details className="bt-disclosure bt-divider">
          <summary>View diff</summary>
          <ul className="bt-list">
            <li className="bt-cell bt-row bt-between"><code>ShortcutMenu.tsx</code><code><span className="bt-good">+31</span> <span className="bt-bad">-8</span></code></li>
            <li className="bt-cell bt-row bt-between"><code>keyBindings.ts</code><code><span className="bt-good">+11</span> <span className="bt-bad">-3</span></code></li>
          </ul>
          <pre className="bt-pre"><span className="bt-bad">- onKeyDown=&#123;handleEscape&#125;</span><span className="bt-good">+ onKeyDown=&#123;handleMenuKeys&#125;</span></pre>
        </details>
        <details className="bt-disclosure">
          <summary>2 passing checks</summary>
          <div className="bt-row"><Tag tone="good"><Check size={13} />Typecheck</Tag><Tag tone="good"><Check size={13} />Unit tests</Tag></div>
        </details>
        {draftOpen ? (
          <form className="bt-stack bt-divider" onSubmit={event => {
            event.preventDefault()
            if (!draftTitle.trim()) return
            setSavedTitle(draftTitle.trim())
            setDraftOpen(false)
          }}>
            <label className="bt-label">PR title<input autoFocus className="bt-field" value={draftTitle} onChange={event => setDraftTitle(event.target.value)} /></label>
            <div className="bt-row">
              <button type="submit" className="bt-button bt-primary" disabled={!draftTitle.trim()}>Save local draft</button>
              <button type="button" className="bt-button" onClick={() => setDraftOpen(false)}>Cancel</button>
            </div>
          </form>
        ) : (
          <div className="bt-row">
            <button type="button" className="bt-button bt-primary" onClick={() => { setDraftTitle(savedTitle || 'Add keyboard navigation'); setDraftOpen(true) }}>
              <GitPullRequest size={16} />{savedTitle ? 'Edit PR draft' : 'Create PR'}
            </button>
            {savedTitle && <span role="status" className="bt-muted bt-wrap">Local draft · {savedTitle}</span>}
          </div>
        )}
      </section>
    </Study>
  )
}

const flashItems = [
  { level: 'info', icon: Info, label: 'Info', message: 'Scheduled maintenance at 02:00 UTC.' },
  { level: 'success', icon: CircleCheck, label: 'Success', message: 'Snapshot created.' },
  { level: 'warning', icon: TriangleAlert, label: 'Warning', message: 'The volume is 85% full.' },
  { level: 'error', icon: CircleAlert, label: 'Error', message: 'Backup validation failed.' },
]

export function AwsFlashbar() {
  const [dismissed, setDismissed] = useState<string[]>([])
  const active = flashItems.filter(item => !dismissed.includes(item.level))

  return (
    <Study family="aws">
      <section className="bt-panel bt-stack" aria-label="Service notifications">
        {active.map(({ level, icon: Icon, label, message }) => (
          <div className="bt-flash" data-level={level} key={level}>
            <Icon size={16} /><div><strong>{label}</strong><p>{message}</p></div>
            <IconButton label={`Dismiss ${label.toLowerCase()} alert`} onClick={() => setDismissed(previous => [...previous, level])}><X size={16} /></IconButton>
          </div>
        ))}
        {active.length === 0 && <p role="status">All notifications dismissed.</p>}
        <div><button type="button" className="bt-button" disabled={!dismissed.length} onClick={() => setDismissed([])}>Reset alerts</button></div>
      </section>
    </Study>
  )
}

const awsInstances = [
  { name: 'studio-web', id: 'i-0c6a8d1f20b3e491a', state: 'Running', type: 't3.medium', zone: 'us-east-1a' },
  { name: 'studio-worker', id: 'i-01b214ca8b3c251fe', state: 'Stopped', type: 't3.small', zone: 'us-east-1b' },
  { name: 'studio-preview', id: 'i-0d2f14ca14afafcc8', state: 'Running', type: 't3.micro', zone: 'us-east-1a' },
]

function InstanceStatus({ state }: { state: string }) {
  return state === 'Running'
    ? <span className="bt-row bt-good"><CircleCheck size={15} />Running</span>
    : <span className="bt-row bt-muted"><Circle size={15} />Stopped</span>
}

export function AwsKeyValueSummary() {
  const [selected, setSelected] = useState(0)
  const instance = awsInstances[selected]
  const arn = `arn:aws:ec2:us-east-1:111122223333:instance/${instance.id}`

  return (
    <Study family="aws">
      <section className="bt-panel bt-stack">
        <div className="bt-row bt-between">
          <h2>Instance summary</h2>
          <select className="bt-select" aria-label="Select instance" value={selected} onChange={event => setSelected(Number(event.target.value))}>
            {awsInstances.map(({ name }, index) => <option key={name} value={index}>{name}</option>)}
          </select>
        </div>
        <dl className="bt-kv">
          <div><dt>Instance state</dt><dd><InstanceStatus state={instance.state} /></dd></div>
          <div><dt>Instance type</dt><dd>{instance.type}</dd></div>
          <div><dt>Availability Zone</dt><dd>{instance.zone}</dd></div>
          <div><dt>Instance ID</dt><dd><code>{instance.id}</code></dd></div>
          <div><dt>Region</dt><dd>US East (N. Virginia)</dd></div>
          <div className="bt-arn"><dt>Instance ARN</dt><dd className="bt-row"><code>{arn}</code><CopyButton key={arn} value={arn} label="Copy ARN" /></dd></div>
        </dl>
      </section>
    </Study>
  )
}

export function AwsEc2Table() {
  const [query, setQuery] = useState('')
  const [state, setState] = useState('')
  const [picker, setPicker] = useState(false)
  const [stateQuery, setStateQuery] = useState('')
  const filterButton = useRef<HTMLButtonElement>(null)
  const normalized = query.trim().toLowerCase()
  const choices = ['Running', 'Stopped'].filter(item => item.toLowerCase().includes(stateQuery.trim().toLowerCase()))
  const visible = awsInstances.filter(item =>
    (!state || item.state === state) && (!normalized || [item.name, item.id, item.type].some(value => value.toLowerCase().includes(normalized))))

  function closePicker() {
    setPicker(false)
    filterButton.current?.focus()
  }

  return (
    <Study family="aws">
      <section className="bt-panel bt-stack bt-cloud-table">
        <h2>Instances <small className="bt-muted" aria-live="polite">({visible.length})</small></h2>
        <div className="bt-row bt-toolbar">
          <input className="bt-field" type="search" aria-label="Find instances" placeholder="Find instances" value={query} onChange={event => setQuery(event.target.value)} />
          <button type="button" ref={filterButton} className="bt-button" aria-expanded={picker}
            onClick={() => { setStateQuery(''); setPicker(!picker) }}><SlidersHorizontal size={14} />Instance state<ChevronDown size={13} /></button>
          {state && (
            <Tag>
              Instance state = {state}
              <IconButton label="Remove state filter" onClick={() => setState('')}><X size={13} /></IconButton>
            </Tag>
          )}
        </div>
        {picker && (
          <form className="bt-row bt-toolbar bt-property-options" aria-label="Available instance state values" onSubmit={event => {
            event.preventDefault()
            if (!choices.length) return
            setState(choices[0])
            closePicker()
          }} onKeyDown={event => {
            if (event.key === 'Escape') { event.stopPropagation(); closePicker() }
          }}>
            <input className="bt-field" autoFocus type="search" aria-label="Search instance states" placeholder="Search states"
              value={stateQuery} onChange={event => setStateQuery(event.target.value)} />
            {choices.map(item => <Toggle key={item} active={state === item} onClick={() => { setState(item); closePicker() }}>{item}</Toggle>)}
            {!choices.length && <span className="bt-muted">No matching states</span>}
          </form>
        )}
        <div className="bt-table-wrap" role="region" aria-label="EC2 instance results" tabIndex={0}>
          <table className="bt-table">
            <thead><tr><th scope="col">Name</th><th scope="col">Instance ID</th><th scope="col">Instance state</th><th scope="col">Instance type</th></tr></thead>
            <tbody>
              {visible.map(item => <tr key={item.id}><td>{item.name}</td><td><code className="bt-wrap">{item.id}</code></td><td><InstanceStatus state={item.state} /></td><td>{item.type}</td></tr>)}
              {!visible.length && <tr><td colSpan={4}>No matching instances. <button type="button" className="bt-button" onClick={() => { setState(''); setQuery('') }}>Clear filters</button></td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </Study>
  )
}

const ec2Pages = [
  { name: 'Dashboard', summary: '2 running instances · 1 stopped instance' },
  { name: 'Instances', summary: 'studio-web · studio-worker · studio-preview' },
  { name: 'Volumes', summary: 'studio-data · studio-cache' },
  { name: 'Snapshots', summary: 'studio-data-2025-01-23' },
]

export function AwsNavigationBreadcrumb() {
  const [page, setPage] = useState(1)
  const [nav, setNav] = useState(true)

  return (
    <Study family="aws">
      <section className="bt-panel bt-console">
        <div className="bt-console-chrome bt-row bt-between">
          <div className="bt-row"><IconButton label={nav ? 'Collapse navigation' : 'Expand navigation'} pressed={nav} onClick={() => setNav(!nav)}><Menu size={17} /></IconButton><strong>EC2 Console</strong></div>
          <span>us-east-1</span>
        </div>
        <div className="bt-console-content" data-open={nav}>
          {nav && (
            <nav className="bt-stack" aria-label="EC2 resources">
              {ec2Pages.map((item, index) => (
                <button key={item.name} type="button" className="bt-button bt-quiet" aria-current={index === page ? 'page' : undefined} onClick={() => setPage(index)}>{item.name}</button>
              ))}
            </nav>
          )}
          <div className="bt-console-main bt-stack">
            <nav className="bt-row bt-breadcrumb" aria-label="Breadcrumb">
              <button type="button" className="bt-button bt-quiet" onClick={() => setPage(0)}>EC2</button><ChevronRight size={13} /><span aria-current="page">{ec2Pages[page].name}</span>
            </nav>
            <h2>{ec2Pages[page].name}</h2>
            <p className="bt-wrap">{ec2Pages[page].summary}</p>
          </div>
        </div>
      </section>
    </Study>
  )
}

const policyActions = [
  { title: 'List report bucket', action: 's3:ListBucket', resource: 'arn:aws:s3:::example-reports' },
  { title: 'Read report objects', action: 's3:GetObject', resource: 'arn:aws:s3:::example-reports/*' },
]

export function AwsIamPolicy() {
  const [view, setView] = useState<'Visual' | 'JSON'>('Visual')
  const [effects, setEffects] = useState(['Allow', 'Deny'])
  const policy = JSON.stringify({
    Version: '2012-10-17',
    Statement: policyActions.map((item, index) => ({ Effect: effects[index], Action: item.action, Resource: item.resource })),
  }, null, 2)

  return (
    <Study family="aws">
      <section className="bt-panel bt-stack bt-policy">
        <h2>Policy editor</h2>
        <div className="bt-row bt-iam-tabs" role="group" aria-label="Policy view">
          <Toggle active={view === 'Visual'} onClick={() => setView('Visual')}>Visual</Toggle>
          <Toggle active={view === 'JSON'} onClick={() => setView('JSON')}>JSON</Toggle>
        </div>
        {view === 'Visual' ? (
          <ul className="bt-list">
            {policyActions.map((item, index) => (
              <li key={item.action} className="bt-cell bt-row bt-between">
                <div><h3>{item.title}</h3><code>{item.action}</code><small className="bt-muted">{item.resource}</small></div>
                <div className="bt-row" aria-label={item.title} role="group">
                  {['Allow', 'Deny'].map(next => <Toggle key={next} active={effects[index] === next} onClick={() => setEffects(previous => previous.map((effect, position) => position === index ? next : effect))}>{next}</Toggle>)}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <pre className="bt-pre" aria-label="Policy JSON">{policy}</pre>
            <CopyButton value={policy} label="Copy JSON" />
          </>
        )}
      </section>
    </Study>
  )
}

const tencentTasks = [
  { name: '控制台视觉检查', owner: '陈宁', status: '进行中' },
  { name: '监控告警配置', owner: '顾晨', status: '已完成' },
  { name: '权限变更复核', owner: '周宁', status: '待处理' },
]

export function TencentTDesignToolbar() {
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')
  const [filter, setFilter] = useState({ name: '', status: '' })
  const visible = tencentTasks.filter(item => item.name.includes(filter.name) && (!filter.status || item.status === filter.status))

  return (
    <Study family="tencent">
      <section className="bt-panel bt-stack bt-tdesign">
        <h2>任务列表</h2>
        <form className="bt-row bt-toolbar" onSubmit={event => { event.preventDefault(); setFilter({ name: name.trim(), status }) }}>
          <input type="search" className="bt-field" aria-label="任务名称" placeholder="任务名称" value={name} onChange={event => setName(event.target.value)} />
          <select className="bt-select" aria-label="任务状态" value={status} onChange={event => setStatus(event.target.value)}>
            <option value="">全部状态</option><option>进行中</option><option>已完成</option><option>待处理</option>
          </select>
          <button type="submit" className="bt-button bt-primary"><Search size={15} />查询</button>
          <button type="button" className="bt-button" onClick={() => { setName(''); setStatus(''); setFilter({ name: '', status: '' }) }}>重置</button>
        </form>
        <div className="bt-table-wrap">
          <table className="bt-table">
            <thead><tr><th scope="col">任务</th><th scope="col">负责人</th><th scope="col">状态</th></tr></thead>
            <tbody>
              {visible.map(item => (
                <tr key={item.name}><td>{item.name}</td><td>{item.owner}</td><td><Tag tone={item.status === '已完成' ? 'good' : item.status === '待处理' ? 'warning' : undefined}><span className="bt-dot" />{item.status}</Tag></td></tr>
              ))}
              {!visible.length && <tr><td colSpan={3}>没有匹配的任务</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </Study>
  )
}

const approvalSteps = [
  { title: '提交申请', detail: '陈宁 · 申请访问报表工作区' },
  { title: '部门审批', detail: '数据产品部 · 确认访问范围' },
  { title: '安全复核', detail: '安全团队 · 复核权限与到期时间' },
  { title: '完成', detail: '审批通过后，申请人可访问报表工作区。' },
]

export function TencentApprovalStepper() {
  const [current, setCurrent] = useState(1)
  const [open, setOpen] = useState<number | null>(1)

  return (
    <Study family="tencent">
      <section className="bt-panel bt-stack bt-tdesign">
        <h2>访问申请</h2>
        <ol className="bt-steps">
          {approvalSteps.map((step, index) => {
            const state = index < current ? 'done' : index === current ? 'current' : 'pending'
            const label = state === 'done' ? '已完成' : state === 'current' ? '进行中' : '待处理'
            return (
              <li className="bt-step" key={step.title} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
                <span className="bt-marker" aria-hidden="true">{state === 'done' ? <Check size={14} /> : index + 1}</span>
                <div>
                  <button type="button" className="bt-button bt-quiet" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}>
                    <span>{step.title}</span><span className="bt-muted">{label}</span>
                  </button>
                  {open === index && <p className="bt-muted">{step.detail}</p>}
                </div>
              </li>
            )
          })}
        </ol>
        <div>
          {current === approvalSteps.length
            ? <button type="button" className="bt-button" onClick={() => { setCurrent(1); setOpen(1) }}>重置审批</button>
            : <button type="button" className="bt-button bt-primary" onClick={() => { setCurrent(current + 1); setOpen(Math.min(current + 1, approvalSteps.length - 1)) }}>通过当前步骤</button>}
        </div>
      </section>
    </Study>
  )
}

export function TencentWeUiActionSheet() {
  const [open, setOpen] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [muted, setMuted] = useState(false)
  const close = () => setOpen(false)

  return (
    <Study family="wechat">
      <LocalSheet title="会话操作" open={open} close={close} content={
        <div className="bt-list bt-weui-cells">
          <div className="bt-cell bt-row"><span className="bt-avatar"><Users size={16} /></span><h2>设计协作群</h2></div>
          <div className="bt-cell bt-row bt-between"><span className="bt-row"><Pin size={16} />置顶聊天</span><span className={pinned ? 'bt-weui-action' : 'bt-muted'}>{pinned ? '已开启' : '已关闭'}</span></div>
          <div className="bt-cell bt-row bt-between"><span className="bt-row">{muted ? <BellOff size={16} /> : <Bell size={16} />}消息免打扰</span><span className={muted ? 'bt-weui-action' : 'bt-muted'}>{muted ? '已开启' : '已关闭'}</span></div>
          <button type="button" className="bt-cell bt-row bt-between bt-weui-action" aria-haspopup="dialog" onClick={() => setOpen(true)}>会话操作<ChevronRight size={16} /></button>
        </div>
      }>
        <button type="button" className="bt-cell" onClick={() => { setPinned(!pinned); close() }}>{pinned ? '取消置顶聊天' : '置顶聊天'}</button>
        <button type="button" className="bt-cell" onClick={() => { setMuted(!muted); close() }}>{muted ? '关闭消息免打扰' : '开启消息免打扰'}</button>
        <button type="button" className="bt-cell" onClick={close}>取消</button>
      </LocalSheet>
    </Study>
  )
}

const pickupTimes = ['11:30', '12:00', '12:30']

export function TencentWechatCapsule() {
  const [sheet, setSheet] = useState<'menu' | 'pickup' | null>(null)
  const [active, setActive] = useState(true)
  const [favorite, setFavorite] = useState(false)
  const [time, setTime] = useState('')
  const [booked, setBooked] = useState('')
  const close = () => setSheet(null)

  function openPickup() {
    setTime(booked || pickupTimes[0])
    setSheet('pickup')
  }

  return (
    <Study family="wechat">
      {active ? (
        <LocalSheet title={sheet === 'menu' ? '小程序菜单' : '预约取餐'} open={sheet !== null} close={close} content={
          <div>
            <div className="bt-mini-header bt-row bt-between">
              <h3>街角咖啡</h3>
              <div className="bt-capsule bt-row" role="group" aria-label="小程序控制">
                <IconButton label="小程序菜单" onClick={() => setSheet('menu')}><MoreHorizontal size={18} /></IconButton>
                <span aria-hidden="true" />
                <IconButton label="关闭小程序" onClick={() => setActive(false)}><CircleDot size={15} /></IconButton>
              </div>
            </div>
            <button type="button" className="bt-mini-service bt-row bt-between" aria-haspopup="dialog" onClick={openPickup}>
              <span className="bt-row"><span className="bt-avatar"><Coffee size={18} /></span>预约取餐</span>
              <span className="bt-row bt-muted">{booked}<ChevronRight size={16} /></span>
            </button>
            {favorite && <div className="bt-cell"><Tag tone="good">已添加到我的小程序</Tag></div>}
          </div>
        }>
          {sheet === 'menu' ? (
            <>
              <button type="button" className="bt-cell" onClick={() => { setFavorite(!favorite); close() }}>{favorite ? '从我的小程序移除' : '添加到我的小程序'}</button>
              <button type="button" className="bt-cell" onClick={openPickup}>预约取餐</button>
              <button type="button" className="bt-cell" onClick={close}>取消</button>
            </>
          ) : (
            <div className="bt-stack bt-pickup">
              <div className="bt-row" role="group" aria-label="取餐时间">
                {pickupTimes.map(item => <Toggle key={item} active={time === item} onClick={() => setTime(item)}>{item}</Toggle>)}
              </div>
              <button type="button" className="bt-button bt-primary" onClick={() => { setBooked(time); close() }}>确认取餐时间</button>
              <button type="button" className="bt-button bt-quiet" onClick={close}>取消</button>
            </div>
          )}
        </LocalSheet>
      ) : <div className="bt-panel"><button type="button" className="bt-button bt-primary" onClick={() => setActive(true)}>打开街角咖啡</button></div>}
    </Study>
  )
}

const metrics = {
  CPU: { unit: '%', '1 小时': [29, 37, 28, 31, 53, 49, 58, 46, 43, 57, 54, 48], '24 小时': [58, 52, 67, 59, 41, 25, 28, 30, 43, 51, 47, 42] },
  QPS: { unit: ' req/s', '1 小时': [135, 148, 182, 177, 196, 256, 223, 238, 210, 242, 272, 260], '24 小时': [175, 181, 143, 157, 224, 256, 232, 212, 241, 289, 308, 266] },
}
const metricWindows = ['1 小时', '24 小时'] as const

export function TencentCloudMonitor() {
  const [metric, setMetric] = useState<keyof typeof metrics>('CPU')
  const [period, setPeriod] = useState<(typeof metricWindows)[number]>('1 小时')
  const chartFill = useId()
  const samples = metrics[metric][period]
  const current = samples[samples.length - 1]
  const ceiling = metric === 'CPU' ? 100 : 350
  const points = samples.map((value, index) => `${index * 240 / (samples.length - 1)},${70 - value * 65 / ceiling}`).join(' ')

  return (
    <Study family="tencent">
      <section className="bt-panel bt-stack">
        <div className="bt-row bt-between"><h2>实例监控</h2><Tag tone="good"><span className="bt-dot" />运行正常</Tag></div>
        <div className="bt-row bt-between">
          <div className="bt-row" aria-label="监控指标" role="group">
            {(['CPU', 'QPS'] as const).map(item => <Toggle key={item} active={metric === item} onClick={() => setMetric(item)}>{item}</Toggle>)}
          </div>
          <select className="bt-select" aria-label="时间范围" value={period} onChange={event => setPeriod(event.target.value === '24 小时' ? '24 小时' : '1 小时')}>
            {metricWindows.map(item => <option key={item}>{item}</option>)}
          </select>
        </div>
        <strong className="bt-number bt-monitor-value" aria-live="polite">{current}{metrics[metric].unit}</strong>
        <svg className="bt-spark" viewBox="0 0 240 72" preserveAspectRatio="none" role="img" aria-label={`${metric} · ${period} · ${samples.join(', ')}`}>
          <defs><linearGradient id={chartFill} x1="0" x2="0" y1="0" y2="1"><stop stopColor="currentColor" stopOpacity=".22" /><stop offset="1" stopColor="currentColor" stopOpacity=".02" /></linearGradient></defs>
          <polygon points={`0,72 ${points} 240,72`} fill={`url(#${chartFill})`} />
          <polyline points={points} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
      </section>
    </Study>
  )
}

const issueOptions = {
  Priority: ['High', 'Medium', 'Low'],
  Status: ['In Progress', 'Todo', 'Done'],
  Cycle: ['Cycle 14', 'Cycle 15', 'Backlog'],
  Label: ['Platform', 'Design', 'Frontend'],
}

function LinearPriority({ priority }: { priority: string }) {
  const filledBars = issueOptions.Priority.length - issueOptions.Priority.indexOf(priority)
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
      {[4, 8, 12].map((height, index) => (
        <rect key={height} x={1 + index * 5} y={14 - height} width="3" height={height} rx="1" fill="currentColor" opacity={index < filledBars ? 1 : .22} />
      ))}
    </svg>
  )
}

function LinearStatus({ status }: { status: string }) {
  const done = status === 'Done'
  const active = status === 'In Progress'
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" className={done ? 'bt-linear-done' : active ? 'bt-warning' : 'bt-muted'}>
      <circle cx="8" cy="8" r="6.75" stroke="currentColor" strokeWidth="1.4" fill={done ? 'currentColor' : 'none'} />
      {active && <path d="M8 3.4a4.6 4.6 0 0 1 0 9.2Z" fill="currentColor" />}
      {done && <path d="m4.6 8.2 2.2 2.2 4.6-4.6" fill="none" stroke="var(--surface)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  )
}

export function LinearIssueRow() {
  const [issue, setIssue] = useState({ Priority: 'High', Status: 'In Progress', Cycle: 'Cycle 14', Label: 'Platform' })
  const [editing, setEditing] = useState<keyof typeof issueOptions | null>(null)
  const [details, setDetails] = useState(false)
  const field = useRef<HTMLSelectElement>(null)

  useEffect(() => {
    if (editing) field.current?.focus()
  }, [editing])

  function handleShortcut(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.nativeEvent.isComposing) return
    if (event.target instanceof HTMLSelectElement) {
      if (event.key === 'Escape') {
        event.stopPropagation()
        setEditing(null)
        event.currentTarget.focus()
      }
      return
    }
    const key = event.key.toLowerCase()
    const attribute = key === 'c' ? 'Cycle' : key === 'l' ? 'Label' : key === 'p' && event.shiftKey ? 'Priority' : null
    if (!attribute) return
    event.preventDefault()
    event.stopPropagation()
    setEditing(attribute)
  }

  return (
    <Study family="linear">
      <section className="bt-panel bt-stack bt-linear-issues" tabIndex={0} aria-label="Issue ENG-412" onKeyDown={handleShortcut}>
        <header><h2>Platform issues</h2></header>
        <div className="bt-issue bt-row">
          <IconButton label={`Priority: ${issue.Priority}`} pressed={editing === 'Priority'} onClick={() => setEditing('Priority')}>
            <LinearPriority priority={issue.Priority} />
          </IconButton>
          <IconButton label={`Status: ${issue.Status}`} pressed={editing === 'Status'} onClick={() => setEditing('Status')}>
            <LinearStatus status={issue.Status} />
          </IconButton>
          <code className="bt-muted">ENG-412</code>
          <button type="button" className="bt-button bt-quiet bt-issue-title" aria-expanded={details} onClick={() => setDetails(!details)}>Improve keyboard navigation</button>
          <Toggle active={editing === 'Cycle'} onClick={() => setEditing('Cycle')}>{issue.Cycle}</Toggle>
        </div>
        {details && <div className="bt-row bt-divider"><Tag>{issue.Priority}</Tag><Tag>{issue.Status}</Tag><Tag>{issue.Label}</Tag></div>}
        {editing && (
          <label className="bt-label">{editing}
            <select ref={field} className="bt-select" value={issue[editing]} onChange={event => {
              setIssue({ ...issue, [editing]: event.target.value })
              setEditing(null)
              event.currentTarget.closest('section')?.focus()
            }}>
              {issueOptions[editing].map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
        )}
        <div className="bt-keys bt-row bt-end" aria-label="Issue shortcuts" role="group">
          <button type="button" className="bt-button bt-quiet" aria-label="Change cycle (C)" onClick={() => setEditing('Cycle')}><kbd>C</kbd></button>
          <button type="button" className="bt-button bt-quiet" aria-label="Change label (L)" onClick={() => setEditing('Label')}><kbd>L</kbd></button>
          <button type="button" className="bt-button bt-quiet" aria-label="Change priority (Shift+P)" onClick={() => setEditing('Priority')}><kbd>⇧P</kbd></button>
        </div>
      </section>
    </Study>
  )
}

const linearIssues = [
  { id: 'ENG-412', title: 'Keyboard navigation', status: 'In Progress' },
  { id: 'ENG-418', title: 'Focus indicator audit', status: 'Todo' },
  { id: 'ENG-421', title: 'Keyboard shortcuts panel', status: 'Todo' },
]
const linearStatuses = ['Todo', 'In Progress']

export function LinearViewFilter() {
  const [mode, setMode] = useState<'List' | 'Board'>('List')
  const [filter, setFilter] = useState('')
  const [command, setCommand] = useState(false)
  const [query, setQuery] = useState('')
  const filterButton = useRef<HTMLButtonElement>(null)
  const results = linearIssues.filter(item => !filter || item.status === filter)
  const options = linearStatuses.filter(status => status.toLowerCase().includes(query.trim().toLowerCase()))

  function closeCommand() {
    setCommand(false)
    filterButton.current?.focus()
  }

  function selectStatus(status: string) {
    setFilter(status)
    closeCommand()
  }

  return (
    <Study family="linear">
      <section className="bt-panel bt-stack bt-linear-filters" aria-label="Project issues" tabIndex={0} onKeyDown={event => {
        if (event.key === 'Escape' && command) {
          event.stopPropagation()
          closeCommand()
        } else if (event.key.toLowerCase() === 'f' && !event.ctrlKey && !event.metaKey && !event.altKey && !(event.target instanceof HTMLInputElement)) {
          event.preventDefault()
          setQuery('')
          setCommand(true)
        }
      }}>
        <div className="bt-row bt-between">
          <button ref={filterButton} type="button" className="bt-button" aria-expanded={command} onClick={() => { setQuery(''); setCommand(!command) }}><SlidersHorizontal size={14} />Filter <kbd>F</kbd></button>
          <div className="bt-row" role="group" aria-label="View layout">
            <Toggle active={mode === 'List'} onClick={() => setMode('List')}><List size={15} />List</Toggle>
            <Toggle active={mode === 'Board'} onClick={() => setMode('Board')}><LayoutGrid size={15} />Board</Toggle>
          </div>
        </div>
        {command && (
          <div className="bt-panel bt-command bt-stack" aria-label="Filter by status">
            <input className="bt-field" autoFocus type="search" placeholder="Filter by status…" aria-label="Search statuses" value={query} onChange={event => setQuery(event.target.value)}
              onKeyDown={event => {
                if (event.key === 'Enter' && options.length) {
                  event.preventDefault()
                  selectStatus(options[0])
                }
              }} />
            {options.map(status => <button type="button" key={status} className="bt-button bt-quiet" onClick={() => selectStatus(status)}><Circle size={13} />{status}{status === filter && <Check size={13} />}</button>)}
            {!options.length && <span className="bt-muted">No matching statuses</span>}
          </div>
        )}
        {filter && <div className="bt-row"><Tag>Status · {filter}<IconButton label="Clear status filter" onClick={() => setFilter('')}><X size={12} /></IconButton></Tag></div>}
        {mode === 'List' ? (
          <ul className="bt-list">{results.map(item => <li className="bt-cell bt-row" key={item.id}><LinearStatus status={item.status} /><span className="bt-sr-only">{item.status}</span><code className="bt-muted">{item.id}</code>{item.title}</li>)}</ul>
        ) : (
          <div className="bt-board">
            {linearStatuses.filter(status => !filter || status === filter).map(status => (
              <section className="bt-stack" key={status}><h3>{status}</h3>
                <ul className="bt-list">
                  {results.filter(item => item.status === status).map(item => <li className="bt-cell" key={item.id}><code className="bt-muted">{item.id}</code><p>{item.title}</p></li>)}
                </ul>
              </section>
            ))}
          </div>
        )}
      </section>
    </Study>
  )
}

const deployments = [
  { name: 'Latest deployment', status: 'Ready', duration: '24s', environment: 'Production', domain: 'studio.example.com', branch: 'main', hash: 'a72e4c1', steps: ['Install dependencies · 8s', 'Build output · 12s', 'Assign domain · 4s'] },
  { name: 'Previous deployment', status: 'Ready', duration: '31s', environment: 'Preview', domain: 'preview.studio.example.com', branch: 'keyboard-nav', hash: 'c9d7fb2', steps: ['Install dependencies · 9s', 'Build output · 18s', 'Assign domain · 4s'] },
]

function VercelMark() {
  return <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1 16 15H0Z" fill="currentColor" /></svg>
}

export function VercelDeploymentCard() {
  const [selected, setSelected] = useState(0)
  const deployment = deployments[selected]

  return (
    <Study family="vercel">
      <section className="bt-panel bt-stack">
        <div className="bt-row bt-between">
          <h2 className="bt-vercel-title bt-row"><VercelMark />Deployment</h2>
          <select className="bt-select" aria-label="Choose deployment" value={selected} onChange={event => setSelected(Number(event.target.value))}>
            {deployments.map((item, index) => <option key={item.name} value={index}>{item.name}</option>)}
          </select>
        </div>
        <div className="bt-row bt-deploy-meta" aria-live="polite">
          <span className="bt-row"><span className="bt-dot" />{deployment.status}</span><span aria-hidden="true">•</span>
          <span className="bt-number">{deployment.duration}</span><span aria-hidden="true">•</span><span>{deployment.environment}</span>
        </div>
        <div className="bt-stack bt-deploy-source">
          <div className="bt-row bt-wrap"><Globe size={15} />{deployment.domain}</div>
          <div className="bt-row"><GitBranch size={15} /><code>{deployment.branch}</code><code className="bt-muted">{deployment.hash}</code></div>
        </div>
        <details className="bt-disclosure bt-divider">
          <summary>Deployment pipeline</summary>
          <ol className="bt-stack">{deployment.steps.map(step => <li key={step} className="bt-row"><Check className="bt-good" size={14} />{step}</li>)}</ol>
        </details>
      </section>
    </Study>
  )
}

const edgeRegions = [
  { code: 'iad1', city: 'Washington, D.C.', latency: '19 ms' },
  { code: 'hnd1', city: 'Tokyo', latency: '36 ms' },
  { code: 'fra1', city: 'Frankfurt', latency: '24 ms' },
]

export function VercelEdgeRegions() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <Study family="vercel">
      <section className="bt-panel bt-stack bt-edge" aria-label="Edge regions">
        <div className="bt-row bt-between">
          <h2 className="bt-vercel-title bt-row bt-wrap"><Globe size={16} />studio.example.com</h2><Tag tone="good"><ShieldCheck size={14} />TLS active</Tag>
        </div>
        <ul className="bt-list">
          {edgeRegions.map((region, index) => (
            <li key={region.code}>
              <button type="button" className="bt-cell bt-row bt-between" aria-expanded={selected === index}
                onClick={() => setSelected(selected === index ? null : index)}>
                <span className="bt-row"><code className="bt-region-code">{region.code}</code>{region.city}</span>
                <span className="bt-row bt-number">{region.latency}<ChevronDown size={14} /></span>
              </button>
              {selected === index && <div className="bt-cell bt-row"><Tag tone="good"><span className="bt-dot" />Operational</Tag></div>}
            </li>
          ))}
        </ul>
      </section>
    </Study>
  )
}

export function VercelGeistCli() {
  const [manager, setManager] = useState<'npx' | 'pnpm'>('npx')
  const snippet = manager === 'npx' ? 'npx vercel deploy' : 'pnpm dlx vercel deploy'

  return (
    <Study family="vercel">
      <section className="bt-panel bt-stack">
        <h2 className="bt-vercel-title bt-row"><VercelMark />Deploy with the CLI</h2>
        <div className="bt-cli">
          <div className="bt-row bt-cli-tabs" role="group" aria-label="Package manager">
            <Toggle active={manager === 'npx'} onClick={() => setManager('npx')}>npx</Toggle>
            <Toggle active={manager === 'pnpm'} onClick={() => setManager('pnpm')}>pnpm</Toggle>
          </div>
          <div className="bt-cli-command">
            <code className="bt-wrap"><span aria-hidden="true" className="bt-muted">$ </span>{snippet}</code>
            <CopyButton key={manager} value={snippet} label="Copy command" toast />
          </div>
        </div>
      </section>
    </Study>
  )
}
