import { forwardRef } from 'react'
import { motion } from 'framer-motion'

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.6 },
  transition: { delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
})

const FLOATIES = [
  { icon: '🎮', className: 'left-[8%] top-[18%]', delay: 0 },
  { icon: '⭐', className: 'right-[10%] top-[24%]', delay: 1.2 },
  { icon: '🎁', className: 'left-[14%] bottom-[18%]', delay: 2.1 },
  { icon: '🕹️', className: 'right-[14%] bottom-[22%]', delay: 0.7 },
]

type Props = { onStart: () => void }

/** "But wait..." — hands the story over to the game. */
const GameIntro = forwardRef<HTMLElement, Props>(function GameIntro({ onStart }, ref) {
  return (
    <section ref={ref} className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
      {FLOATIES.map((f) => (
        <span
          key={f.icon}
          className={`pointer-events-none absolute text-3xl opacity-30 animate-float sm:text-4xl ${f.className}`}
          style={{ animationDelay: `${f.delay}s` }}
          aria-hidden
        >
          {f.icon}
        </span>
      ))}

      <motion.h2 {...inView()} className="text-5xl font-bold sm:text-7xl">
        But wait...{' '}
        <motion.span
          className="inline-block"
          animate={{ x: [0, -6, 6, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1.5 }}
        >
          👀
        </motion.span>
      </motion.h2>

      <motion.p {...inView(0.4)} className="mt-6 max-w-md text-lg text-white/80 sm:text-xl">
        You don't get your birthday surprise <span className="font-semibold text-blush">that</span> easily.
      </motion.p>
      <motion.p {...inView(0.9)} className="mt-3 font-serif text-2xl italic text-butter sm:text-3xl">
        Your story has only just started...
      </motion.p>

      <motion.div {...inView(1.4)} className="relative mt-12">
        <span className="absolute inset-0 -z-10 animate-pulse rounded-3xl bg-gradient-to-r from-blush via-butter to-lilac opacity-60 blur-2xl" />
        <motion.button
          type="button"
          onClick={onStart}
          whileHover={{ scale: 1.05, rotate: -1 }}
          whileTap={{ scale: 0.95, y: 4 }}
          className="cursor-pointer rounded-3xl border-b-[6px] border-[#c2477f] bg-gradient-to-r from-blush via-peach to-butter px-9 py-5 text-xl font-bold tracking-wide text-night shadow-2xl shadow-blush/40 active:border-b-2 sm:px-12 sm:text-2xl"
        >
          START THE GAME 🎮
        </motion.button>
      </motion.div>

      <motion.p
        {...inView(1.8)}
        className="mt-6 text-xs font-medium uppercase tracking-[0.4em] text-white/40"
      >
        <motion.span animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.4, repeat: Infinity }}>
          ▸ press start ◂
        </motion.span>
      </motion.p>
    </section>
  )
})

export default GameIntro
