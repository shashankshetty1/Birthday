import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Photo } from '../../lib/photos'

const HOLD_MS = 5200
const CROSSFADE_SEC = 1.6

// Slow drift paths, one per slide, so every memory moves a little differently.
const KEN_BURNS = [
  { from: { scale: 1.02, x: '-1.5%', y: '1%' }, to: { scale: 1.14, x: '1.5%', y: '-1.5%' } },
  { from: { scale: 1.14, x: '1%', y: '-1%' }, to: { scale: 1.03, x: '-1%', y: '1%' } },
  { from: { scale: 1.04, x: '1.5%', y: '1.5%' }, to: { scale: 1.15, x: '-1%', y: '-1%' } },
  { from: { scale: 1.12, x: '-1%', y: '-1.5%' }, to: { scale: 1.02, x: '1%', y: '1.5%' } },
]

type Props = { photos: Photo[] }

/** A looping, cinematic reel: crossfades with a soft blur, Ken Burns drift, grain, vignette and light leaks. */
export default function MemoryMontage({ photos }: Props) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    photos.forEach((p) => {
      const img = new Image()
      img.src = p.src
    })
    const t = window.setInterval(() => setIndex((i) => (i + 1) % photos.length), HOLD_MS)
    return () => window.clearInterval(t)
  }, [photos])

  const photo = photos[index]
  const drift = KEN_BURNS[index % KEN_BURNS.length]

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] bg-black shadow-2xl shadow-black/60 ring-1 ring-white/10">
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0, filter: 'blur(14px) brightness(1.5)' }}
          animate={{ opacity: 1, filter: 'blur(0px) brightness(1)' }}
          exit={{ opacity: 0, filter: 'blur(10px) brightness(1.2)' }}
          transition={{ duration: CROSSFADE_SEC, ease: 'easeInOut' }}
        >
          {/* Blurred fill so portrait and landscape photos both sit naturally without cropping or stretching. */}
          <img src={photo.src} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-125 object-cover opacity-55 blur-2xl" />
          <motion.img
            src={photo.src}
            alt={photo.alt}
            draggable={false}
            className="absolute inset-0 h-full w-full object-contain"
            initial={drift.from}
            animate={drift.to}
            transition={{ duration: HOLD_MS / 1000 + CROSSFADE_SEC, ease: 'linear' }}
          />
        </motion.div>
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(10,4,20,0.7)_100%)]" />
      <div className="film-grain pointer-events-none absolute inset-0" />
      <motion.div
        className="pointer-events-none absolute -inset-1/4 mix-blend-screen"
        style={{ background: 'radial-gradient(circle at 20% 15%, rgba(255,179,138,0.28), transparent 35%), radial-gradient(circle at 85% 90%, rgba(255,126,182,0.22), transparent 40%)' }}
        animate={{ opacity: [0.5, 1, 0.6, 0.9, 0.5], rotate: [0, 4, -2, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="absolute inset-x-4 top-4 flex gap-1.5">
        {photos.map((p, i) => (
          <span key={p.src} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
            {i === index && (
              <motion.span
                className="block h-full rounded-full bg-white/90"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: HOLD_MS / 1000, ease: 'linear' }}
              />
            )}
            {i < index && <span className="block h-full w-full bg-white/60" />}
          </span>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="absolute bottom-3 left-4 font-hand text-xl text-white/85 drop-shadow"
        >
          memory #{String(index + 1).padStart(2, '0')}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}
