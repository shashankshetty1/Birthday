import { motion } from 'framer-motion'
import { TODAY_PHOTO } from '../../lib/photos'

const fadeUp = (delay: number, duration = 1.1) => ({
  initial: { opacity: 0, y: 18, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { delay, duration, ease: [0.22, 1, 0.36, 1] as const },
})

/** The heartfelt part, revealed line by line while the memories play. */
export default function BirthdayMessage() {
  return (
    <div className="text-center md:text-left">
      <motion.p {...fadeUp(0.4)} className="text-xs font-medium uppercase tracking-[0.35em] text-butter/80">
        ✨ a little memory reel ✨
      </motion.p>

      <h1 className="mt-3 font-serif text-5xl font-semibold leading-[0.95] sm:text-6xl lg:text-7xl">
        <motion.span {...fadeUp(1)} className="block italic">
          Happy Birthday,
        </motion.span>
        <motion.span {...fadeUp(1.8, 1.4)} className="mt-1 block">
          <span className="text-gradient italic">Ankhi</span>{' '}
          <motion.span
            className="inline-block"
            animate={{ scale: [1, 1.18, 1, 1.12, 1] }}
            transition={{ delay: 3.2, duration: 1.4, repeat: Infinity, repeatDelay: 1.2 }}
          >
            ❤️
          </motion.span>
        </motion.span>
      </h1>

      <motion.p {...fadeUp(3)} className="mt-4 font-serif text-2xl italic text-white/90 sm:text-3xl">
        To my favourite person in the world.
      </motion.p>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 4, duration: 1 }}
        className="mx-auto mt-6 h-px w-40 origin-center bg-gradient-to-r from-transparent via-blush/70 to-transparent md:mx-0 md:origin-left md:from-blush/70"
      />

      <div className="mt-6 flex items-center justify-center gap-4 md:justify-start">
        <div className="max-w-sm space-y-2 text-[0.95rem] leading-relaxed text-white/75 sm:text-base">
          <motion.p {...fadeUp(4.6)}>From the little Ankhi in these photos to the person you are today...</motion.p>
          <motion.p {...fadeUp(6)} className="text-white/90">
            I'm really happy I get to be a part of your story. ❤️
          </motion.p>
        </div>

        <motion.figure
          initial={{ opacity: 0, scale: 0.6, rotate: 0 }}
          animate={{ opacity: 1, scale: 1, rotate: 6 }}
          transition={{ delay: 6.8, type: 'spring', stiffness: 160, damping: 14 }}
          className="w-20 shrink-0 rounded-md bg-white p-1.5 pb-5 shadow-xl shadow-black/40 sm:w-24"
        >
          <img src={TODAY_PHOTO.src} alt={TODAY_PHOTO.alt} className="aspect-[4/5] w-full rounded-sm object-cover object-[55%_30%]" />
          <figcaption className="mt-1 text-center font-hand text-base leading-none text-night">today ✨</figcaption>
        </motion.figure>
      </div>
    </div>
  )
}
