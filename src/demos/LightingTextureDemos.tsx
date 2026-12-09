import React, { useState, useRef } from 'react'
import { Sparkles, Layers, Sun } from 'lucide-react'

// 11. Glow Effect
export const GlowEffectDemo = React.memo(() => {
  const [intense, setIntense] = useState(true)
  return (
    <div className="h-full w-full bg-[#07070c] flex flex-col items-center justify-center gap-3 relative overflow-hidden">
      <div
        className="absolute w-36 h-36 rounded-full blur-3xl transition-opacity duration-500"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.7), transparent 70%)',
          opacity: intense ? 0.9 : 0.35,
        }}
      />
      <button
        onClick={() => setIntense((v) => !v)}
        className="relative z-10 px-5 py-2.5 rounded-xl bg-indigo-500/20 border border-indigo-400/70 text-indigo-100 font-semibold text-sm transition-all duration-300 cursor-pointer"
        style={{
          boxShadow: intense
            ? '0 0 20px rgba(99,102,241,0.65), 0 0 45px rgba(56,189,248,0.4)'
            : '0 0 8px rgba(99,102,241,0.25)',
        }}
      >
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-cyan-300" />
          Neon Glow ({intense ? 'High' : 'Low'})
        </span>
      </button>
    </div>
  )
})

// 12. Inner Shadow
export const InnerShadowDemo = React.memo(() => {
  const [depth, setDepth] = useState<'deep' | 'soft'>('deep')
  return (
    <div className="h-full w-full bg-zinc-900 flex flex-col items-center justify-center gap-3 p-4">
      <button
        onClick={() => setDepth((d) => (d === 'deep' ? 'soft' : 'deep'))}
        className="w-48 h-24 rounded-2xl bg-zinc-900 border border-white/5 flex flex-col items-center justify-center transition-all duration-300 cursor-pointer"
        style={{
          boxShadow:
            depth === 'deep'
              ? 'inset 0 10px 22px rgba(0,0,0,0.85), inset 0 2px 6px rgba(0,0,0,0.9), 0 1px 0 rgba(255,255,255,0.08)'
              : 'inset 0 4px 10px rgba(0,0,0,0.55), 0 1px 0 rgba(255,255,255,0.06)',
        }}
      >
        <span className="text-xs font-mono text-zinc-400">RECESSED WELL</span>
        <span className="text-sm font-semibold text-zinc-200 mt-1">
          {depth === 'deep' ? 'Deep Inset' : 'Soft Inset'}
        </span>
      </button>
    </div>
  )
})

// 13. Layered Shadows
export const LayeredShadowsDemo = React.memo(() => {
  const [layered, setLayered] = useState(true)
  return (
    <div className="h-full w-full bg-slate-100 flex flex-col items-center justify-center gap-3 p-4">
      <button
        onClick={() => setLayered((l) => !l)}
        className="w-44 h-24 rounded-2xl bg-white flex flex-col items-center justify-center transition-all duration-300 cursor-pointer border border-slate-200/60"
        style={{
          boxShadow: layered
            ? '0 1px 1px rgba(0,0,0,0.04), 0 2px 2px rgba(0,0,0,0.04), 0 4px 4px rgba(0,0,0,0.04), 0 8px 12px rgba(0,0,0,0.06), 0 16px 28px rgba(0,0,0,0.08)'
            : '0 8px 16px rgba(0,0,0,0.18)',
        }}
      >
        <Layers className="w-4 h-4 text-indigo-500 mb-1" />
        <span className="text-xs font-bold text-slate-800">
          {layered ? '5-Layer Smooth Shadow' : 'Flat 1-Layer Shadow'}
        </span>
        <span className="text-[10px] text-slate-500 mt-0.5">点击切换对比</span>
      </button>
    </div>
  )
})

// 14. Ambient Shadow
export const AmbientShadowDemo = React.memo(() => {
  const [hover, setHover] = useState(false)
  return (
    <div className="h-full w-full bg-zinc-950 flex items-center justify-center p-4">
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="relative w-44 h-28 rounded-2xl cursor-pointer transition-transform duration-300"
        style={{ transform: hover ? 'translateY(-5px)' : 'translateY(0)' }}
      >
        <img
          src="/images/abstract-art.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-1 w-full h-full object-cover rounded-2xl blur-2xl transition-opacity duration-300"
          style={{ opacity: hover ? 0.9 : 0.65, transform: 'translateY(10px) scale(0.96)' }}
        />
        <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden border border-white/20">
          <img src="/images/abstract-art.jpg" alt="Iridescent glass" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-2.5">
            <span className="text-[11px] font-semibold text-white">Color-Matched Glow</span>
          </div>
        </div>
      </div>
    </div>
  )
})

// 15. Backdrop Blur
export const BackdropBlurDemo = React.memo(() => {
  const [blur, setBlur] = useState(14)
  return (
    <div className="relative h-full w-full bg-zinc-950 overflow-hidden flex flex-col justify-between p-3">
      <img
        src="/images/city-neon.jpg"
        alt="Tokyo neon alley"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div
        className="relative z-10 m-auto w-48 py-3 px-4 rounded-xl bg-black/25 border border-white/25 text-center text-white shadow-xl"
        style={{ backdropFilter: `blur(${blur}px)` }}
      >
        <div className="text-xs font-semibold">Frosted Panel</div>
        <div className="text-[10px] font-mono text-white/85">blur({blur}px)</div>
      </div>

      <div className="relative z-20 flex items-center gap-2 bg-black/70 backdrop-blur px-2.5 py-1 rounded-lg border border-white/15">
        <span className="text-[10px] text-zinc-300 font-mono">Blur</span>
        <input
          type="range"
          min={0}
          max={24}
          value={blur}
          onChange={(e) => setBlur(Number(e.target.value))}
          className="flex-1 accent-indigo-400 h-1 cursor-pointer"
        />
        <span className="text-[10px] text-zinc-300 font-mono w-7 text-right">{blur}px</span>
      </div>
    </div>
  )
})

// 16. Spotlight Effect
export const SpotlightEffectDemo = React.memo(() => {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 140, y: 90, active: false })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className="relative h-full w-full bg-zinc-950 p-3 grid grid-cols-2 gap-2 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0.45,
          background: `radial-gradient(160px circle at ${pos.x}px ${pos.y}px, rgba(99,102,241,0.28), transparent 75%)`,
        }}
      />
      {['Raycast', 'Linear', 'Vercel', 'Stripe'].map((brand) => (
        <div
          key={brand}
          className="relative z-10 rounded-xl border border-white/10 bg-zinc-900/60 flex items-center justify-center text-xs font-semibold text-zinc-200"
        >
          {brand}
        </div>
      ))}
    </div>
  )
})

// 17. Gradient Border
export const GradientBorderDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-950 flex items-center justify-center p-4">
      <div
        className="p-[2px] rounded-2xl animate-rotate-border"
        style={{
          background: 'conic-gradient(from var(--angle), #6366f1, #ec4899, #06b6d4, #10b981, #6366f1)',
        }}
      >
        <div className="px-6 py-5 rounded-[14px] bg-zinc-950 text-center">
          <div className="text-xs font-mono text-indigo-300 uppercase tracking-wider">Conic Spin</div>
          <div className="text-sm font-bold text-white mt-1">Gradient Border</div>
        </div>
      </div>
    </div>
  )
})

// 18. Specular Highlight
export const SpecularHighlightDemo = React.memo(() => {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 50, y: 50 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className="h-full w-full bg-zinc-950 flex items-center justify-center p-4"
    >
      <div className="relative w-48 h-28 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/15 overflow-hidden flex items-center justify-center shadow-xl">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at ${pos.x}% ${pos.y}%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.08) 35%, transparent 65%)`,
          }}
        />
        <div className="relative z-10 flex items-center gap-2 text-zinc-100 font-semibold text-sm">
          <Sun className="w-4 h-4 text-amber-200" />
          Glossy Surface
        </div>
      </div>
    </div>
  )
})

// 19. Chromatic Aberration
export const ChromaticAberrationDemo = React.memo(() => {
  const [offset, setOffset] = useState(5)
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const dx = Math.abs((e.clientX - rect.left) / rect.width - 0.5) * 20
    setOffset(Math.max(2, dx))
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset(5)}
      className="relative h-full w-full bg-black overflow-hidden select-none"
    >
      <svg className="hidden">
        <filter id="ca-red">
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
        </filter>
        <filter id="ca-green">
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" />
        </filter>
        <filter id="ca-blue">
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" />
        </filter>
      </svg>

      <img
        src="/images/city-neon.jpg"
        alt="Chromatic red"
        className="absolute inset-0 w-full h-full object-cover mix-blend-screen"
        style={{ filter: 'url(#ca-red)', transform: `translateX(${-offset}px) scale(1.04)` }}
      />
      <img
        src="/images/city-neon.jpg"
        alt="Chromatic green"
        className="absolute inset-0 w-full h-full object-cover mix-blend-screen"
        style={{ filter: 'url(#ca-green)', transform: 'scale(1.04)' }}
      />
      <img
        src="/images/city-neon.jpg"
        alt="Chromatic blue"
        className="absolute inset-0 w-full h-full object-cover mix-blend-screen"
        style={{ filter: 'url(#ca-blue)', transform: `translateX(${offset}px) scale(1.04)` }}
      />
    </div>
  )
})

// 20. Liquid Glass
export const LiquidGlassDemo = React.memo(() => {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 140, y: 100 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    setPos({
      x: Math.max(44, Math.min(rect.width - 44, e.clientX - rect.left)),
      y: Math.max(40, Math.min(rect.height - 40, e.clientY - rect.top)),
    })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className="relative h-full w-full bg-zinc-950 overflow-hidden select-none"
    >
      <svg className="hidden">
        <filter id="liquid-refract">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="20" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <img src="/images/city-neon.jpg" alt="Liquid refraction" className="w-full h-full object-cover" />

      <div
        className="pointer-events-none absolute w-24 h-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60 shadow-[0_8px_28px_rgba(0,0,0,0.45),inset_0_2px_10px_rgba(255,255,255,0.7)]"
        style={{
          left: pos.x,
          top: pos.y,
          backdropFilter: 'blur(2px)',
          filter: 'url(#liquid-refract)',
          background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.28), rgba(255,255,255,0.04))',
        }}
      />
    </div>
  )
})
