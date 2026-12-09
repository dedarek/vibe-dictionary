import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Menu, X, ChevronLeft, ChevronRight, Smartphone, Tablet, Monitor, Camera, FileText, Image as ImageIcon } from 'lucide-react'

// 63. Masonry Layout
export const MasonryLayoutDemo = React.memo(() => {
  const photos = [
    '/images/portrait.jpg',
    '/images/city-neon.jpg',
    '/images/mountain-aurora.jpg',
    '/images/macro-watch.jpg',
    '/images/architecture.jpg',
    '/images/abstract-art.jpg',
  ]
  const [heights, setHeights] = useState([54, 82, 46, 72, 54, 76])
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between overflow-hidden">
      <div className="columns-3 gap-2 overflow-y-auto mini-scroll flex-1">
        {heights.map((h, i) => (
          <div
            key={i}
            style={{ height: h }}
            className="mb-2 break-inside-avoid rounded-lg border border-zinc-200 in-[html.dark]:border-white/15 overflow-hidden relative"
          >
            <img
              src={photos[i % photos.length]}
              alt={`Masonry ${i + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
      <button
        onClick={() => setHeights((prev) => [...prev, 42 + Math.floor(Math.random() * 48)])}
        className="mt-2 self-end text-[11px] px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/15 text-zinc-800 in-[html.dark]:text-zinc-200 cursor-pointer"
      >
        + Add Photo
      </button>
    </div>
  )
})

// 64. Split Screen
export const SplitScreenDemo = React.memo(() => {
  const [split, setSplit] = useState(50)
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.buttons !== 1) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const pct = ((e.clientX - rect.left) / rect.width) * 100
    setSplit(Math.max(15, Math.min(85, pct)))
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onClick={(e) => {
        const rect = ref.current?.getBoundingClientRect()
        if (!rect) return
        setSplit(Math.max(15, Math.min(85, ((e.clientX - rect.left) / rect.width) * 100)))
      }}
      className="relative h-full w-full overflow-hidden select-none cursor-ew-resize bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100"
    >
      <img
        src="/images/portrait.jpg"
        alt="B&W side"
        className="absolute inset-0 w-full h-full object-cover object-top grayscale contrast-125"
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
      >
        <img
          src="/images/portrait.jpg"
          alt="Color side"
          className="w-full h-full object-cover object-top"
        />
      </div>
      <span className="absolute bottom-2 left-2.5 px-2 py-0.5 rounded bg-black/60 text-[10px] font-bold text-white">
        COLOR
      </span>
      <span className="absolute bottom-2 right-2.5 px-2 py-0.5 rounded bg-black/60 text-[10px] font-bold text-white">
        B&amp;W
      </span>
      <div
        style={{ left: `${split}%` }}
        className="absolute top-0 bottom-0 w-0.5 -ml-[1px] bg-white shadow flex items-center justify-center"
      >
        <div className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[9px] flex items-center justify-center shadow font-bold">
          ↔
        </div>
      </div>
    </div>
  )
})

// 65. Asymmetric Layout
export const AsymmetricLayoutDemo = React.memo(() => {
  const [flip, setFlip] = useState(false)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div className="flex-1 grid grid-cols-12 gap-2 items-center">
        <div
          className={`${
            flip ? 'col-start-6 col-span-7' : 'col-span-7'
          } relative h-28 rounded-xl overflow-hidden border border-zinc-200 in-[html.dark]:border-white/15 p-2.5 flex flex-col justify-between transition-all duration-300`}
        >
          <img src="/images/architecture.jpg" alt="Architecture" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <span className="relative z-10 text-[10px] font-mono text-amber-100">EDITORIAL</span>
          <span className="relative z-10 text-xs font-bold text-white">Off-Balance Tension</span>
        </div>
        <div
          className={`${
            flip ? 'col-start-1 col-span-4 row-start-1' : 'col-span-4 col-start-9'
          } relative h-20 rounded-xl overflow-hidden border border-zinc-200 in-[html.dark]:border-white/15 -mt-6`}
        >
          <img src="/images/portrait.jpg" alt="Editorial accent" className="w-full h-full object-cover object-top" />
        </div>
      </div>
      <button
        onClick={() => setFlip((f) => !f)}
        className="self-end text-[11px] px-2.5 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/15 text-zinc-800 in-[html.dark]:text-zinc-200 cursor-pointer"
      >
        Flip Balance
      </button>
    </div>
  )
})

// 66. Hero Section
export const HeroSectionDemo = React.memo(() => {
  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 overflow-hidden flex flex-col items-center justify-center p-4 text-center">
      <div className="absolute -top-12 w-48 h-28 rounded-full bg-indigo-500/35 blur-2xl pointer-events-none" />
      <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-[10px] font-mono text-indigo-700 in-[html.dark]:text-indigo-300">
        v2.0 NOW LIVE
      </span>
      <h4 className="text-lg font-black text-zinc-900 in-[html.dark]:text-zinc-100 mt-2 leading-tight">
        Build Faster With <span className="text-indigo-700 in-[html.dark]:text-indigo-400">Vibe</span>
      </h4>
      <p className="text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400 mt-1 max-w-[210px]">
        Ship production UI in minutes, not weeks.
      </p>
      <div className="flex gap-2 mt-3">
        <span className="px-3 py-1 rounded-lg bg-zinc-900 text-white in-[html.dark]:bg-zinc-100 in-[html.dark]:text-zinc-900 text-[11px] font-bold">Get Started</span>
        <span className="px-3 py-1 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-900 in-[html.dark]:text-zinc-100 text-[11px] font-medium border border-zinc-200 in-[html.dark]:border-white/10">
          Docs
        </span>
      </div>
    </div>
  )
})

// 67. Sticky Navigation
export const StickyNavigationDemo = React.memo(() => {
  const [scrolled, setScrolled] = useState(false)
  return (
    <div
      onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 16)}
      className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 overflow-y-auto mini-scroll relative"
    >
      <div
        className={`sticky top-0 z-10 px-3 flex items-center justify-between transition-all duration-200 border-b ${
          scrolled
            ? 'h-9 bg-white/80 in-[html.dark]:bg-zinc-900/80 backdrop-blur-md border-zinc-200 in-[html.dark]:border-white/15'
            : 'h-12 bg-zinc-50 in-[html.dark]:bg-zinc-950 border-transparent'
        }`}
      >
        <span className="text-xs font-bold text-zinc-900 in-[html.dark]:text-zinc-100">BRAND</span>
        <div className="flex gap-2 text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">
          <span>Docs</span>
          <span>Pricing</span>
        </div>
      </div>
      <div className="p-3 space-y-3 text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400">
        <div className="h-16 rounded-lg bg-indigo-500/15 border border-indigo-400/20 flex items-center justify-center text-indigo-700 in-[html.dark]:text-indigo-300">
          向下滚动看顶部导航栏收缩吸顶
        </div>
        <div className="h-20 rounded-lg bg-zinc-100/80 in-[html.dark]:bg-white/5" />
        <div className="h-20 rounded-lg bg-zinc-100/80 in-[html.dark]:bg-white/5" />
      </div>
    </div>
  )
})

// 68. Responsive Grid
export const ResponsiveGridDemo = React.memo(() => {
  const [cols, setCols] = useState<1 | 2 | 4>(2)
  return (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex flex-col justify-between">
      <div
        className="grid gap-1.5 my-auto"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {[1, 2, 3, 4].map((n) => (
          <motion.div
            key={n}
            layout
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="h-10 rounded-lg bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-xs font-mono text-indigo-700 in-[html.dark]:text-indigo-300"
          >
            {n}
          </motion.div>
        ))}
      </div>
      <div className="flex justify-center gap-1.5">
        <button
          onClick={() => setCols(1)}
          className={`px-2 py-1 rounded text-[10px] flex items-center gap-1 cursor-pointer ${
            cols === 1 ? 'bg-indigo-600 text-white' : 'bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-700 in-[html.dark]:text-zinc-300'
          }`}
        >
          <Smartphone className="w-3 h-3" /> 1 Col
        </button>
        <button
          onClick={() => setCols(2)}
          className={`px-2 py-1 rounded text-[10px] flex items-center gap-1 cursor-pointer ${
            cols === 2 ? 'bg-indigo-600 text-white' : 'bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-700 in-[html.dark]:text-zinc-300'
          }`}
        >
          <Tablet className="w-3 h-3" /> 2 Col
        </button>
        <button
          onClick={() => setCols(4)}
          className={`px-2 py-1 rounded text-[10px] flex items-center gap-1 cursor-pointer ${
            cols === 4 ? 'bg-indigo-600 text-white' : 'bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-700 in-[html.dark]:text-zinc-300'
          }`}
        >
          <Monitor className="w-3 h-3" /> 4 Col
        </button>
      </div>
    </div>
  )
})

// 69. Floating Action Button
export const FabDemo = React.memo(() => {
  const [open, setOpen] = useState(false)
  const actions = [
    { icon: Camera, label: 'Photo' },
    { icon: FileText, label: 'Note' },
    { icon: ImageIcon, label: 'Asset' },
  ]
  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center">
      <span className="text-xs text-zinc-600 in-[html.dark]:text-zinc-400">点击右下角悬浮按钮</span>
      <div className="absolute bottom-3 right-3 flex flex-col items-end gap-1.5">
        <AnimatePresence>
          {open &&
            actions.map((a, i) => (
              <motion.button
                key={a.label}
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.8 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => setOpen(false)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-100 in-[html.dark]:bg-zinc-800 border border-zinc-200 in-[html.dark]:border-white/15 text-[11px] text-zinc-900 in-[html.dark]:text-zinc-100 shadow cursor-pointer"
              >
                <a.icon className="w-3 h-3 text-indigo-700 in-[html.dark]:text-indigo-400" />
                {a.label}
              </motion.button>
            ))}
        </AnimatePresence>
        <button
          onClick={() => setOpen((o) => !o)}
          className="w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shadow-lg shadow-indigo-500/40 cursor-pointer transition-transform"
          style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
})

// 70. Bottom Sheet
export const BottomSheetDemo = React.memo(() => {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex items-center justify-center overflow-hidden">
      <button
        onClick={() => setOpen(true)}
        className="px-3.5 py-1.5 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/15 border border-zinc-200 in-[html.dark]:border-white/15 text-xs font-medium text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        Open Bottom Sheet
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 30 }}
              className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-white in-[html.dark]:bg-zinc-900 border-t border-zinc-200 in-[html.dark]:border-white/15 p-3.5"
            >
              <div className="w-9 h-1 rounded-full bg-zinc-600 mx-auto mb-2.5" />
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-zinc-900 in-[html.dark]:text-zinc-100">Share Options</span>
                <button onClick={() => setOpen(false)} className="text-[11px] text-indigo-700 in-[html.dark]:text-indigo-400 cursor-pointer">
                  Done
                </button>
              </div>
              <p className="text-[11px] text-zinc-600 in-[html.dark]:text-zinc-400 mt-1">Slides up smoothly from the bottom edge.</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
})

// 71. Drawer
export const DrawerDemo = React.memo(() => {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 flex items-center justify-center overflow-hidden">
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-100 in-[html.dark]:bg-white/10 hover:bg-zinc-200/80 in-[html.dark]:hover:bg-white/15 border border-zinc-200 in-[html.dark]:border-white/15 text-xs font-medium text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
      >
        <Menu className="w-3.5 h-3.5" /> Open Drawer
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-black/60"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 30 }}
              className="absolute inset-y-0 left-0 w-44 bg-white in-[html.dark]:bg-zinc-900 border-r border-zinc-200 in-[html.dark]:border-white/15 p-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-zinc-900 in-[html.dark]:text-zinc-100">Menu</span>
                  <button onClick={() => setOpen(false)} className="text-zinc-600 in-[html.dark]:text-zinc-400 hover:text-zinc-900 in-[html.dark]:hover:text-zinc-100 cursor-pointer">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-1.5 text-xs text-zinc-700 in-[html.dark]:text-zinc-300">
                  <div className="px-2 py-1 rounded bg-zinc-100 in-[html.dark]:bg-white/10">Dashboard</div>
                  <div className="px-2 py-1 rounded hover:bg-zinc-100/80 in-[html.dark]:hover:bg-white/5">Analytics</div>
                  <div className="px-2 py-1 rounded hover:bg-zinc-100/80 in-[html.dark]:hover:bg-white/5">Settings</div>
                </div>
              </div>
              <span className="text-[10px] text-zinc-600 in-[html.dark]:text-zinc-400">Slide-over Panel</span>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
})

// 72. Lightbox
export const LightboxDemo = React.memo(() => {
  const [idx, setIdx] = useState<number | null>(null)
  const items = [
    { title: 'Tokyo Neon', img: '/images/city-neon.jpg' },
    { title: 'Alpine Night', img: '/images/mountain-aurora.jpg' },
    { title: 'Architecture', img: '/images/architecture.jpg' },
  ]
  return (
    <div className="relative h-full w-full bg-zinc-50 dark:bg-zinc-950 [html:not(.dark)_&]:bg-zinc-50 [html.dark_&]:bg-zinc-950 text-zinc-900 in-[html.dark]:text-zinc-100 p-3 flex items-center justify-center">
      <div className="grid grid-cols-3 gap-2 w-full">
        {items.map((item, i) => (
          <button
            key={item.title}
            onClick={() => setIdx(i)}
            className="relative h-24 rounded-xl overflow-hidden flex items-end p-2 text-[11px] font-bold text-white cursor-pointer hover:scale-[1.03] transition-transform border border-zinc-200 in-[html.dark]:border-white/15"
          >
            <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <span className="relative z-10 truncate">{item.title}</span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {idx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/85 backdrop-blur-sm z-20 flex items-center justify-between p-3"
          >
            <button
              onClick={() => setIdx((idx + items.length - 1) % items.length)}
              className="p-1 rounded-full bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
              aria-label="Prev"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              className="relative w-48 h-36 rounded-xl overflow-hidden p-3 flex flex-col justify-between text-white shadow-2xl border border-zinc-300 in-[html.dark]:border-white/20"
            >
              <img src={items[idx].img} alt={items[idx].title} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
              <div className="relative z-10 flex justify-between items-center">
                <span className="text-xs font-bold">{items[idx].title}</span>
                <button onClick={() => setIdx(null)} className="p-0.5 rounded bg-black/50 cursor-pointer">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="relative z-10 text-[10px] text-zinc-100">Lightbox ({idx + 1}/3)</span>
            </motion.div>
            <button
              onClick={() => setIdx((idx + 1) % items.length)}
              className="p-1 rounded-full bg-zinc-100 in-[html.dark]:bg-white/10 text-zinc-900 in-[html.dark]:text-zinc-100 cursor-pointer"
              aria-label="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
})
