import { motion } from 'framer-motion'

/** The black "something is about to be revealed" beat between the login and the memories. */
export default function RewindIntro() {
  return (
    <motion.div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden bg-[#07030d] px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.2 } }}
      transition={{ duration: 0.5 }}
    >
      {/* Old-tape scanlines rolling past. */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, #fff 0 1px, transparent 1px 4px)' }}
        animate={{ backgroundPositionY: ['0px', '-160px'] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute h-40 w-40 rounded-full bg-blush/40 blur-3xl"
        animate={{ scale: [0.4, 1.4, 1], opacity: [0, 0.9, 0.6] }}
        transition={{ duration: 2.6, ease: 'easeOut' }}
      />

      <motion.p
        className="relative font-serif text-2xl italic text-white/80 sm:text-3xl"
        initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ delay: 0.3, duration: 0.9 }}
      >
        Before the surprise...
      </motion.p>
      <motion.p
        className="relative mt-2 font-serif text-3xl italic sm:text-4xl"
        initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ delay: 1.3, duration: 0.9 }}
      >
        let's rewind a little <span className="not-italic">⏪</span>
      </motion.p>
    </motion.div>
  )
}
