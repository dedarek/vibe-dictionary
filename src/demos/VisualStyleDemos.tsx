import { portraitPhoto, neonStreet, alpineNight } from '../data/studioImages'
import React, { useState } from 'react'
import { Sparkles, Cpu, BatteryCharging, Wifi, Sun, Volume2 } from 'lucide-react'

// 1. Bento Grid
export const BentoGridDemo = React.memo(() => {
  const [active, setActive] = useState<number>(0)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center">
      <div className="grid grid-cols-4 grid-rows-3 gap-2 w-full h-full">
        <button
          onClick={() => setActive(0)}
          className={`col-span-2 row-span-2 rounded-xl p-2.5 text-left transition-all border flex flex-col justify-between ${
            active === 0
              ? 'bg-gradient-to-br from-indigo-500/30 to-purple-500/20 border-indigo-400/50'
              : 'bg-white/90 in-[html.dark]:bg-zinc-900/90 border-zinc-200 in-[html.dark]:border-white/10 hover:border-zinc-300 in-[html.dark]:hover:border-white/20'
          }`}
        >
          <div className="flex items-center justify-between">
            <Cpu className="w-4 h-4 text-indigo-700 in-[html.dark]:text-indigo-300" />
            <span className="text-[10px] font-mono text-indigo-700 in-[html.dark]:text-indigo-300">M4 PRO</span>
          </div>
          <div>
            <div className="text-sm font-bold text-zinc-900 in-[html.dark]:text-zinc-100 leading-tight">Neural Core</div>
            <div className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">38 TOPS Engine</div>
          </div>
        </button>

        <button
          onClick={() => setActive(1)}
          className={`col-span-2 row-span-1 rounded-xl px-2.5 py-2 text-left transition-all border flex items-center justify-between ${
            active === 1
              ? 'bg-emerald-500/20 border-emerald-400/50'
              : 'bg-white/90 in-[html.dark]:bg-zinc-900/90 border-zinc-200 in-[html.dark]:border-white/10 hover:border-zinc-300 in-[html.dark]:hover:border-white/20'
          }`}
        >
          <div className="flex items-center gap-2">
            <BatteryCharging className="w-4 h-4 text-emerald-700 in-[html.dark]:text-emerald-400" />
            <span className="text-xs font-semibold text-zinc-900 in-[html.dark]:text-zinc-100">22h Battery</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-700 in-[html.dark]:text-emerald-400">100%</span>
        </button>

        <button
          onClick={() => setActive(2)}
          className={`col-span-1 row-span-1 rounded-xl p-2 transition-all border flex flex-col items-center justify-center ${
            active === 2
              ? 'bg-sky-500/20 border-sky-400/50'
              : 'bg-white/90 in-[html.dark]:bg-zinc-900/90 border-zinc-200 in-[html.dark]:border-white/10 hover:border-zinc-300 in-[html.dark]:hover:border-white/20'
          }`}
        >
          <Wifi className="w-4 h-4 text-sky-700 in-[html.dark]:text-sky-400" />
          <span className="text-[9px] text-zinc-700 in-[html.dark]:text-zinc-300 mt-1">Wi-Fi 7</span>
        </button>

        <button
          onClick={() => setActive(3)}
          className={`col-span-1 row-span-2 rounded-xl p-2 transition-all border flex flex-col items-center justify-between ${
            active === 3
              ? 'bg-amber-500/20 border-amber-400/50'
              : 'bg-white/90 in-[html.dark]:bg-zinc-900/90 border-zinc-200 in-[html.dark]:border-white/10 hover:border-zinc-300 in-[html.dark]:hover:border-white/20'
          }`}
        >
          <Sun className="w-4 h-4 text-amber-700 in-[html.dark]:text-amber-300" />
          <span className="text-[10px] font-mono text-amber-700 in-[html.dark]:text-amber-300">1600</span>
          <span className="text-[9px] text-zinc-600 in-[html.dark]:text-zinc-400">Nits</span>
        </button>

        <button
          onClick={() => setActive(4)}
          className={`col-span-3 row-span-1 rounded-xl px-3 py-1.5 transition-all border flex items-center justify-between ${
            active === 4
              ? 'bg-pink-500/20 border-pink-400/50'
              : 'bg-white/90 in-[html.dark]:bg-zinc-900/90 border-zinc-200 in-[html.dark]:border-white/10 hover:border-zinc-300 in-[html.dark]:hover:border-white/20'
          }`}
        >
          <div className="flex items-center gap-2">
            <Volume2 className="w-3.5 h-3.5 text-pink-700 in-[html.dark]:text-pink-400" />
            <span className="text-xs font-medium text-zinc-900 in-[html.dark]:text-zinc-100">Spatial Audio</span>
          </div>
          <div className="flex gap-0.5 items-end h-3">
            {[40, 80, 60, 100, 50].map((h, i) => (
              <span key={i} className="w-1 bg-pink-400 rounded-full" style={{ height: `${h}%` }} />
            ))}
          </div>
        </button>
      </div>
    </div>
  )
})

// 2. Glassmorphism
export const GlassmorphismDemo = React.memo(() => {
  return (
    <div className="relative h-full w-full bg-zinc-50 in-[html.dark]:bg-zinc-950 overflow-hidden flex items-center justify-center p-4">
      <img
        src={neonStreet}
        alt="Neon street"
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />
      <div className="absolute inset-0 bg-black/25" />

      <div className="relative z-10 w-full max-w-[235px] rounded-2xl bg-white/15 backdrop-blur-xl border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-3.5 text-white">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-white/85">Frosted Card</span>
          <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
        </div>
        <div className="text-sm font-semibold">Glassmorphism</div>
        <div className="text-[11px] text-white/80 mt-0.5">Neon reflections</div>
        <div className="mt-2.5 flex items-center gap-2">
          <div className="h-1.5 flex-1 rounded-full bg-white/25 overflow-hidden">
            <div className="h-full w-2/3 bg-white/90 rounded-full" />
          </div>
          <span className="text-[10px] font-mono">68%</span>
        </div>
      </div>
    </div>
  )
})

// 5. Neobrutalism
export const NeobrutalismDemo = React.memo(() => {
  const [count, setCount] = useState(1)
  return (
    <div className="h-full w-full bg-yellow-100 in-[html.dark]:bg-yellow-950 p-4 flex flex-col items-center justify-center gap-3 relative overflow-hidden">
      <div className="px-3 py-1 bg-[#22d3ee] border-[3px] border-black font-black text-xs text-black uppercase tracking-wide shadow-[4px_4px_0_#000]">
        RAW BRUTAL #{count}
      </div>
      <button
        onClick={() => setCount((c) => c + 1)}
        className="px-5 py-2.5 bg-[#fb7185] border-[3px] border-black font-black text-sm text-black shadow-[5px_5px_0_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-[1px_1px_0_#000] transition-all cursor-pointer"
      >
        CLICK ME!
      </button>
    </div>
  )
})

// 6. Mesh Gradient
export const MeshGradientDemo = React.memo(() => {
  const palettes = [
    ['#ff6b6b', '#4ecdc4', '#556270', '#c7f464'],
    ['#7c3aed', '#ec4899', '#3b82f6', '#06b6d4'],
    ['#f59e0b', '#ef4444', '#8b5cf6', '#10b981'],
  ]
  const [idx, setIdx] = useState(0)
  const p = palettes[idx]
  return (
    <button
      onClick={() => setIdx((i) => (i + 1) % palettes.length)}
      className="relative h-full w-full overflow-hidden bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer text-left"
    >
      <div
        className="absolute -top-10 -left-10 w-52 h-52 rounded-full blur-2xl opacity-85 animate-mesh-1"
        style={{ background: p[0] }}
      />
      <div
        className="absolute -bottom-10 -right-10 w-56 h-56 rounded-full blur-2xl opacity-80 animate-mesh-2"
        style={{ background: p[1] }}
      />
      <div
        className="absolute top-8 right-6 w-40 h-40 rounded-full blur-2xl opacity-75 animate-mesh-1"
        style={{ background: p[2] }}
      />
      <div
        className="absolute bottom-4 left-8 w-36 h-36 rounded-full blur-2xl opacity-70 animate-mesh-2"
        style={{ background: p[3] }}
      />
      <div className="relative z-10 h-full flex items-end p-3">
        <span className="px-2.5 py-1 rounded-full bg-white/95 in-[html.dark]:bg-zinc-900/95 border border-zinc-200 in-[html.dark]:border-zinc-800 shadow-sm text-[11px] font-medium text-zinc-900 in-[html.dark]:text-zinc-100">
          Palette {idx + 1}/3 · 点击切换
        </span>
      </div>
    </button>
  )
})

// 7. Aurora Gradient
export const AuroraGradientDemo = React.memo(() => {
  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 overflow-hidden flex items-end p-3">
      <img
        src={alpineNight}
        alt="Starry alpine night"
        className="absolute inset-0 w-full h-full object-cover brightness-75"
      />
      <div
        className="absolute -top-10 -left-8 right-0 h-44 blur-2xl mix-blend-screen animate-aurora pointer-events-none"
        style={{
          background:
            'linear-gradient(105deg, rgba(16,185,129,0.75), rgba(6,182,212,0.65), rgba(168,85,247,0.75), transparent 90%)',
        }}
      />
      <div
        className="absolute top-2 left-4 -right-8 h-36 blur-2xl mix-blend-screen animate-aurora pointer-events-none"
        style={{
          animationDelay: '-3.5s',
          background:
            'linear-gradient(90deg, rgba(52,211,153,0.65), rgba(56,189,248,0.55), rgba(236,72,153,0.55))',
        }}
      />
      <div className="relative z-10 rounded-lg px-2.5 py-1.5 bg-white/95 in-[html.dark]:bg-zinc-900/95 border border-zinc-200 in-[html.dark]:border-zinc-800 shadow-sm">
        <div className="text-[10px] font-mono tracking-wide text-emerald-800 in-[html.dark]:text-emerald-300 uppercase">68°N · Tromsø</div>
        <div className="text-sm font-semibold text-zinc-900 in-[html.dark]:text-zinc-100">Aurora Over Peaks</div>
      </div>
    </div>
  )
})

// 8. Film Grain
export const FilmGrainDemo = React.memo(() => {
  const [mode, setMode] = useState<'heavy' | 'subtle' | 'off'>('heavy')
  const nextMode = () => setMode((m) => (m === 'heavy' ? 'subtle' : m === 'subtle' ? 'off' : 'heavy'))

  return (
    <div
      onClick={nextMode}
      className="relative h-full w-full bg-zinc-50 in-[html.dark]:bg-zinc-950 overflow-hidden flex items-end p-3 cursor-pointer"
    >
      <img
        src={portraitPhoto}
        alt="Editorial portrait"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      <svg className="hidden">
        <filter id="vibe-film-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </svg>
      {mode !== 'off' && (
        <div
          className="absolute inset-0 pointer-events-none mix-blend-overlay"
          style={{
            filter: 'url(#vibe-film-grain)',
            opacity: mode === 'heavy' ? 0.65 : 0.28,
          }}
        />
      )}
      <div className="relative z-10 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur border border-white/15 text-[11px] font-medium text-amber-100">
        {mode === 'heavy' ? '16mm Heavy Grain' : mode === 'subtle' ? '35mm Subtle Grain' : 'Clean Digital (Off)'}
      </div>
    </div>
  )
})

// 9. Halftone
export const HalftoneDemo = React.memo(() => {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative h-full w-full bg-yellow-100 in-[html.dark]:bg-fuchsia-950 overflow-hidden flex items-end p-3"
    >
      <img
        src={portraitPhoto}
        alt="Halftone portrait"
        className="absolute inset-0 w-full h-full object-cover object-top grayscale contrast-150 brightness-110 mix-blend-multiply in-[html.dark]:invert in-[html.dark]:mix-blend-screen"
      />
      <div
        className="absolute inset-0 pointer-events-none transition-transform duration-300 mix-blend-screen"
        style={{
          backgroundImage: 'radial-gradient(#ec4899 1.8px, transparent 2px)',
          backgroundSize: '7px 7px',
          transform: hovered ? 'translate(2px, 2px)' : 'translate(0, 0)',
          opacity: 0.75,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none transition-transform duration-300 mix-blend-screen"
        style={{
          backgroundImage: 'radial-gradient(#06b6d4 1.5px, transparent 1.7px)',
          backgroundSize: '7px 7px',
          backgroundPosition: '3.5px 3.5px',
          transform: hovered ? 'translate(-2px, -2px)' : 'translate(0, 0)',
          opacity: 0.65,
        }}
      />
      <div className="relative z-10 px-2.5 py-0.5 bg-zinc-900 text-yellow-200 in-[html.dark]:bg-yellow-200 in-[html.dark]:text-zinc-950 font-black text-[11px] tracking-wider uppercase border border-black shadow-[3px_3px_0_#ec4899]">
        POP HALFTONE
      </div>
    </div>
  )
})

// 10. Duotone
export const DuotoneDemo = React.memo(() => {
  const presets = [
    { name: 'Spotify', dark: [0.12, 0.11, 0.29], light: [0.2, 0.83, 0.6] },
    { name: 'Cyber', dark: [0.23, 0.03, 0.39], light: [0.96, 0.45, 0.71] },
    { name: 'Sunset', dark: [0.27, 0.04, 0.04], light: [0.98, 0.75, 0.14] },
    { name: 'Original', dark: null, light: null },
  ]
  const [idx, setIdx] = useState(0)
  const p = presets[idx]
  const filterId = `duotone-photo-${idx}`

  return (
    <div
      onClick={() => setIdx((i) => (i + 1) % presets.length)}
      className="relative h-full w-full overflow-hidden cursor-pointer flex items-end p-3 bg-zinc-50 in-[html.dark]:bg-zinc-950"
    >
      {p.dark && p.light && (
        <svg className="hidden">
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="table" tableValues={`${p.dark[0]} ${p.light[0]}`} />
              <feFuncG type="table" tableValues={`${p.dark[1]} ${p.light[1]}`} />
              <feFuncB type="table" tableValues={`${p.dark[2]} ${p.light[2]}`} />
            </feComponentTransfer>
          </filter>
        </svg>
      )}
      <img
        src={portraitPhoto}
        alt="Duotone portrait"
        className="absolute inset-0 w-full h-full object-cover object-top"
        style={{ filter: p.dark ? `url(#${filterId})` : 'none' }}
      />
      <div className="relative z-10 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur text-[11px] font-medium text-white border border-white/15">
        {p.name} · 点击切换
      </div>
    </div>
  )
})
