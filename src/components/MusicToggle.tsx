import { motion } from 'framer-motion'
import { useMusic } from '../lib/music/MusicProvider'

function Equalizer({ active }: { active: boolean }) {
  return (
    <span className="flex h-3.5 items-end gap-[2px]" aria-hidden>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-[3px] rounded-full bg-butter"
          animate={active ? { height: ['30%', '100%', '45%', '80%', '30%'] } : { height: '30%' }}
          transition={active ? { duration: 1.1, repeat: Infinity, delay: i * 0.18 } : { duration: 0.3 }}
        />
      ))}
    </span>
  )
}

export default function MusicToggle() {
  const { playing, blocked, toggle } = useMusic()

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2 }}
      whileTap={{ scale: 0.92 }}
      className="fixed right-3 top-3 z-50 flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-night/60 px-3.5 py-2 text-sm font-medium text-white shadow-lg backdrop-blur-md transition-colors hover:bg-night/80 sm:right-5 sm:top-5"
    >
      {blocked && !playing && <span className="absolute inset-0 animate-ping rounded-full border-2 border-blush/60" aria-hidden />}
      <Equalizer active={playing} />
      <span>{blocked && !playing ? '🎵 Tap for music' : playing ? '🎵 Music On' : '🔇 Music Off'}</span>
    </motion.button>
  )
}
