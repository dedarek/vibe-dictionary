import React, { useState } from 'react'
import { motion } from 'framer-motion'

// 3. Neumorphism
export const NeumorphismDemo = React.memo(() => {
  const [pressed, setPressed] = useState(false)
  const [toggle, setToggle] = useState(true)

  return (
    <div className="h-full w-full bg-zinc-200 in-[html.dark]:bg-zinc-900 [--soft-shadow:#b9bbc2] [--soft-rim:#fcfcfd] in-[html.dark]:[--soft-shadow:#080809] in-[html.dark]:[--soft-rim:#303036] flex items-center justify-center gap-5 p-4 select-none">
      <button
        onClick={() => setPressed((p) => !p)}
        className="w-20 h-20 rounded-2xl flex flex-col items-center justify-center gap-1 text-slate-600 in-[html.dark]:text-zinc-400 font-semibold text-xs transition-all duration-200 cursor-pointer"
        style={{
          background: 'inherit',
          boxShadow: pressed
            ? 'inset 6px 6px 12px var(--soft-shadow), inset -6px -6px 12px var(--soft-rim)'
            : '8px 8px 16px var(--soft-shadow), -8px -8px 16px var(--soft-rim)',
        }}
      >
        <span className={`w-2.5 h-2.5 rounded-full transition-colors ${pressed ? 'bg-indigo-500' : 'bg-slate-400'}`} />
        <span>{pressed ? 'Inset' : 'Extruded'}</span>
      </button>

      <div className="flex flex-col items-center gap-2">
        <button
          onClick={() => setToggle((t) => !t)}
          aria-label="Neumorphic toggle"
          aria-pressed={toggle}
          className="w-16 h-8 rounded-full p-1 bg-zinc-200 in-[html.dark]:bg-zinc-900 transition-all duration-200 flex items-center cursor-pointer"
          style={{
            background: 'inherit',
            boxShadow: 'inset 4px 4px 8px var(--soft-shadow), inset -4px -4px 8px var(--soft-rim)',
          }}
        >
          <motion.div
            animate={{ x: toggle ? 32 : 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="w-6 h-6 rounded-full"
            style={{
              background: toggle ? 'linear-gradient(145deg, #6366f1, #4f46e5)' : 'inherit',
              boxShadow: '3px 3px 6px var(--soft-shadow), -2px -2px 5px var(--soft-rim)',
            }}
          />
        </button>
        <span className="text-[11px] font-medium text-zinc-600 in-[html.dark]:text-zinc-400">Soft UI</span>
      </div>
    </div>
  )
})

// 4. Claymorphism
export const ClaymorphismDemo = React.memo(() => {
  const [squish, setSquish] = useState(false)
  return (
    <div className="h-full w-full bg-gradient-to-br from-sky-100 via-indigo-100 to-pink-100 in-[html.dark]:from-slate-950 in-[html.dark]:via-indigo-950 in-[html.dark]:to-zinc-950 flex items-center justify-center gap-4 p-4">
      <motion.button
        onClick={() => setSquish((s) => !s)}
        whileHover={{ scale: 1.06, y: -3 }}
        whileTap={{ scale: 0.92, scaleY: 0.86 }}
        animate={{ rotate: squish ? 6 : 0 }}
        transition={{ type: 'spring', stiffness: 350, damping: 14 }}
        className="px-5 py-4 rounded-[28px] bg-gradient-to-br from-rose-300 to-pink-400 text-rose-950 font-bold text-sm cursor-pointer"
        style={{
          boxShadow:
            '0 18px 30px -8px rgba(244, 63, 94, 0.45), inset 0 6px 10px rgba(255,255,255,0.65), inset 0 -8px 12px rgba(190, 18, 60, 0.35)',
        }}
      >
        Puffy Clay
      </motion.button>

      <motion.div
        whileHover={{ scale: 1.08, rotate: -6 }}
        className="w-16 h-16 rounded-[24px] bg-gradient-to-br from-amber-200 to-amber-400 flex items-center justify-center text-amber-900 font-extrabold text-lg"
        style={{
          boxShadow:
            '0 16px 26px -6px rgba(245, 158, 11, 0.4), inset 0 6px 8px rgba(255,255,255,0.75), inset 0 -6px 10px rgba(180, 83, 9, 0.3)',
        }}
      >
        3D
      </motion.div>
    </div>
  )
})
