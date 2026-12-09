import { watchPhoto, neonStreet } from '../data/studioImages'
import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Heart, Share2, Bookmark } from 'lucide-react'

// 33. Magnetic Button
export const MagneticButtonDemo = React.memo(() => {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const btnRef = useRef<HTMLButtonElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = btnRef.current?.getBoundingClientRect()
    if (!rect) return
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) * 0.35
    const dy = (e.clientY - cy) * 0.35
    setOffset({
      x: Math.max(-28, Math.min(28, dx)),
      y: Math.max(-22, Math.min(22, dy)),
    })
  }

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex items-center justify-center"
    >
      <motion.button
        ref={btnRef}
        animate={{ x: offset.x, y: offset.y }}
        transition={{ type: 'spring', stiffness: 300, damping: 16 }}
        className="px-5 py-2.5 rounded-full bg-indigo-600 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 cursor-pointer"
      >
        Magnetic Pull
      </motion.button>
    </div>
  )
})

// 34. 3D Tilt
export const Tilt3DDemo = React.memo(() => {
  const ref = useRef<HTMLDivElement>(null)
  const [rot, setRot] = useState({ rx: 0, ry: 0 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setRot({ rx: -py * 26, ry: px * 26 })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setRot({ rx: 0, ry: 0 })}
      className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex items-center justify-center p-4"
      style={{ perspective: '700px' }}
    >
      <div
        className="relative w-48 h-32 rounded-2xl overflow-hidden p-3.5 flex flex-col justify-between border border-zinc-300 in-[html.dark]:border-white/25 shadow-2xl transition-transform duration-150 ease-out"
        style={{
          transform: `rotateX(${rot.rx}deg) rotateY(${rot.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <img
          src={watchPhoto}
          alt="Mechanical watch"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
        <span className="relative z-10 text-[10px] font-mono text-amber-100" style={{ transform: 'translateZ(20px)' }}>
          CALIBRE 3235
        </span>
        <span className="relative z-10 text-sm font-bold text-white" style={{ transform: 'translateZ(30px)' }}>
          3D Perspective Tilt
        </span>
      </div>
    </div>
  )
})

// 35. Hover Reveal
export const HoverRevealDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex items-center justify-center p-4">
      <div className="group relative w-52 h-32 rounded-2xl border border-zinc-200 in-[html.dark]:border-white/15 overflow-hidden cursor-pointer">
        <img
          src={neonStreet}
          alt="Tokyo neon street"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <span className="text-xs font-bold text-white">Shinjuku Rain</span>
          <div className="flex items-center gap-1.5">
            <span className="p-1.5 rounded-lg bg-zinc-200/80 in-[html.dark]:bg-white/15 backdrop-blur text-rose-700 in-[html.dark]:text-rose-400">
              <Heart className="w-3 h-3" />
            </span>
            <span className="p-1.5 rounded-lg bg-zinc-200/80 in-[html.dark]:bg-white/15 backdrop-blur text-sky-700 in-[html.dark]:text-sky-400">
              <Share2 className="w-3 h-3" />
            </span>
            <span className="p-1.5 rounded-lg bg-zinc-200/80 in-[html.dark]:bg-white/15 backdrop-blur text-amber-700 in-[html.dark]:text-amber-400">
              <Bookmark className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>
    </div>
  )
})

// 36. Hover Lift
export const HoverLiftDemo = React.memo(() => {
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex items-center justify-center p-4">
      <div className="w-48 h-28 rounded-2xl bg-white in-[html.dark]:bg-zinc-900 border border-zinc-200 in-[html.dark]:border-white/10 p-4 flex flex-col justify-center items-center text-center transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_20px_35px_-10px_rgba(99,102,241,0.45)] hover:border-indigo-400/50 cursor-pointer">
        <div className="text-sm font-bold text-zinc-900 in-[html.dark]:text-zinc-100">Hover to Lift</div>
        <div className="text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400 mt-1">translateY(-8px) + elevation</div>
      </div>
    </div>
  )
})

// 37. Cursor Trail
export const CursorTrailDemo = React.memo(() => {
  const ref = useRef<HTMLDivElement>(null)
  const [dots, setDots] = useState<Array<{ x: number; y: number; id: number }>>([])
  const idRef = useRef(0)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const id = ++idRef.current
    setDots((prev) => [...prev.slice(-11), { x: e.clientX - rect.left, y: e.clientY - rect.top, id }])
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setDots([])}
      className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 overflow-hidden flex items-center justify-center select-none"
    >
      <span className="text-xs text-zinc-600 in-[html.dark]:text-zinc-400 pointer-events-none">在此区域移动鼠标</span>
      {dots.map((d, i) => {
        const ratio = (i + 1) / dots.length
        return (
          <div
            key={d.id}
            className="pointer-events-none absolute rounded-full bg-cyan-400 -translate-x-1/2 -translate-y-1/2"
            style={{
              left: d.x,
              top: d.y,
              width: 6 + ratio * 12,
              height: 6 + ratio * 12,
              opacity: ratio * 0.85,
            }}
          />
        )
      })}
    </div>
  )
})

// 38. Custom Cursor
export const CustomCursorDemo = React.memo(() => {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0, inside: false })
  const [label, setLabel] = useState<string>('')

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, inside: true })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setPos((p) => ({ ...p, inside: false }))
        setLabel('')
      }}
      className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center gap-2 cursor-none overflow-hidden select-none"
    >
      {(['VIEW', 'DRAG', 'PLAY'] as const).map((zone) => (
        <div
          key={zone}
          onMouseEnter={() => setLabel(zone)}
          onMouseLeave={() => setLabel('')}
          className="flex-1 h-24 rounded-xl border border-zinc-200 in-[html.dark]:border-white/10 bg-white/70 in-[html.dark]:bg-zinc-900/70 flex items-center justify-center text-xs font-mono text-zinc-600 in-[html.dark]:text-zinc-400"
        >
          {zone}
        </div>
      ))}

      {pos.inside && (
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-30 flex items-center justify-center rounded-full bg-white text-black font-bold text-[10px] transition-[width,height] duration-150"
          style={{
            left: pos.x,
            top: pos.y,
            width: label ? 46 : 16,
            height: label ? 46 : 16,
          }}
        >
          {label}
        </div>
      )}
    </div>
  )
})

// 39. Image Magnifier
export const ImageMagnifierDemo = React.memo(() => {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 140, y: 90, px: 50, py: 50, active: false })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setPos({
      x,
      y,
      px: (x / rect.width) * 100,
      py: (y / rect.height) * 100,
      active: true,
    })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 overflow-hidden select-none cursor-crosshair"
    >
      <img
        src={watchPhoto}
        alt="Mechanical watch gears"
        className="w-full h-full object-cover"
      />

      {pos.active && (
        <div
          className="pointer-events-none absolute w-24 h-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-zinc-300 in-[html.dark]:border-white/90 shadow-2xl"
          style={{
            left: pos.x,
            top: pos.y,
            backgroundImage: `url(${watchPhoto})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: '260%',
            backgroundPosition: `${pos.px}% ${pos.py}%`,
          }}
        />
      )}
    </div>
  )
})

// 40. Ripple Effect
export const RippleEffectDemo = React.memo(() => {
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([])
  const idRef = useRef(0)

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const id = ++idRef.current
    setRipples((prev) => [...prev, { x: e.clientX - rect.left, y: e.clientY - rect.top, id }])
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id))
    }, 650)
  }

  return (
    <div
      onClick={handleClick}
      className="relative h-full w-full bg-indigo-50 in-[html.dark]:bg-indigo-950/60 overflow-hidden flex items-center justify-center cursor-pointer select-none"
    >
      <span className="text-xs font-semibold text-indigo-700 in-[html.dark]:text-indigo-300 pointer-events-none">点击任意处扩散水波纹</span>
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          initial={{ scale: 0, opacity: 0.65 }}
          animate={{ scale: 4.5, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="pointer-events-none absolute w-16 h-16 -ml-8 -mt-8 rounded-full bg-indigo-300/50"
          style={{ left: r.x, top: r.y }}
        />
      ))}
    </div>
  )
})

// 41. Particle Trail
export const ParticleTrailDemo = React.memo(() => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<
    Array<{ x: number; y: number; vx: number; vy: number; life: number; color: string }>
  >([])
  const rafRef = useRef<number | null>(null)

  const tick = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    particlesRef.current = particlesRef.current.filter((p) => p.life > 0)
    for (const p of particlesRef.current) {
      p.x += p.vx
      p.y += p.vy
      p.vy += 0.04
      p.life -= 0.03
      ctx.globalAlpha = Math.max(0, p.life)
      ctx.fillStyle = p.color
      ctx.beginPath()
      ctx.arc(p.x, p.y, 3 * p.life + 1, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1

    if (particlesRef.current.length > 0) {
      rafRef.current = requestAnimationFrame(tick)
    } else {
      rafRef.current = null
    }
  }

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const handleMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height
    const colors = ['#38bdf8', '#f472b6', '#facc15', '#34d399']
    for (let i = 0; i < 3; i++) {
      particlesRef.current.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 2.6,
        vy: (Math.random() - 0.7) * 2.4,
        life: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(tick)
    }
  }

  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 overflow-hidden flex items-center justify-center">
      <span className="pointer-events-none text-xs text-zinc-600 in-[html.dark]:text-zinc-400">划过生成粒子</span>
      <canvas
        ref={canvasRef}
        width={320}
        height={224}
        onMouseMove={handleMove}
        className="absolute inset-0 w-full h-full"
      />
    </div>
  )
})

// 42. Cursor-following Gradient
export const CursorGradientDemo = React.memo(() => {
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
      className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `radial-gradient(circle 140px at ${pos.x}% ${pos.y}%, rgba(236,72,153,0.45), rgba(99,102,241,0.25) 45%, transparent 80%)`,
      }}
    >
      <div className="px-4 py-2 rounded-xl bg-white/95 in-[html.dark]:bg-zinc-900/95 border border-zinc-200 in-[html.dark]:border-zinc-800 shadow-sm backdrop-blur-sm text-xs font-medium text-zinc-900 in-[html.dark]:text-zinc-100 pointer-events-none">
        Follows Pointer ({Math.round(pos.x)}%, {Math.round(pos.y)}%)
      </div>
    </div>
  )
})
