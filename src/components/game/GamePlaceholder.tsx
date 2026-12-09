import { motion } from 'framer-motion'

/** Stand-in until the story game is built. */
export default function GamePlaceholder() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 text-center">
      <motion.div
        animate={{ rotate: [0, -8, 8, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 0.8 }}
        className="text-6xl"
        aria-hidden
      >
        🎮
      </motion.div>
      <h1 className="mt-6 text-3xl font-bold sm:text-4xl">Loading your story...</h1>
      <p className="mt-3 font-hand text-2xl text-white/70">Chapter 1 is almost ready 😌</p>
    </main>
  )
}
