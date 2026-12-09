import { motion } from 'framer-motion'

export default function SuccessMessage() {
  return (
    <div className="py-6 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 12 }}
        className="mb-4 text-6xl"
        aria-hidden
      >
        🥳
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: [0.6, 1.12, 1] }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-3xl font-bold leading-tight sm:text-4xl"
      >
        <span className="text-gradient">WOWWW</span> 😭❤️
        <br />
        <span className="text-gradient">YOU ARE A GENIUS!!!</span>
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="mt-5 font-hand text-3xl text-white/85"
      >
        Okay okay... you can come in 😌
      </motion.p>
    </div>
  )
}
