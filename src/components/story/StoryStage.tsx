
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import RewindIntro from './RewindIntro'
import MemoryMontage from './MemoryMontage'
import BirthdayMessage from './BirthdayMessage'
import { CHILDHOOD_PHOTOS } from '../../lib/photos'
import { useMusic } from '../../lib/music/MusicProvider'

const REWIND_MS = 3200

export default function StoryStage() {
  const { play } = useMusic()
  const [revealed, setRevealed] = useState(false)
  const [irisDone, setIrisDone] = useState(false)

  useEffect(() => {
    play()
    const t = window.setTimeout(() => setRevealed(true), REWIND_MS)
    return () => window.clearTimeout(t)
  }, [play])

  return (
    <>
      <AnimatePresence>
        {!revealed && <RewindIntro key="rewind" />}
      </AnimatePresence>

      {revealed && (
        <motion.main
          initial={{ clipPath: 'circle(0% at 50% 50vh)' }}
          animate={{ clipPath: 'circle(150% at 50% 50vh)' }}
          transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1] }}
          onAnimationComplete={() => setIrisDone(true)}
          style={irisDone ? { clipPath: 'none' } : undefined}
        >
          {/* Existing birthday memory section */}
          <section className="relative min-h-dvh">
            <div className="mx-auto grid min-h-dvh max-w-6xl items-center gap-7 px-4 pb-20 pt-16 md:grid-cols-[1fr_1.05fr] md:gap-12 md:px-8 md:pt-20">
              <div className="h-[46svh] md:order-2 md:h-[76vh]">
                <MemoryMontage photos={CHILDHOOD_PHOTOS} />
              </div>

              <BirthdayMessage />
            </div>
          </section>

          {/* Small personal video section */}
          <section className="relative flex min-h-[80svh] flex-col items-center justify-center px-5 py-20 text-center">

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mx-auto w-full max-w-2xl"
            >
              <span className="mb-5 inline-block rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs uppercase tracking-[0.2em] text-white/60">
                Made with love ❤️
              </span>

              <h2 className="mb-5 font-hand text-4xl text-white sm:text-6xl">
                And one more little thing...
              </h2>

              <p className="mx-auto mb-3 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
                I put in a little effort and made a small video just for 102 KG avrgeee Hehe!!
              </p>

              <p className="mb-9 text-sm text-white/50">
                Hope you like this little surprise, Ankhiiii 🥹💕
              </p>

              <div className="mb-4 font-hand text-2xl text-blush">
                A little video for you 🎬
              </div>

              <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-2 shadow-2xl shadow-blush/10">
                <video
  controls
  playsInline
  preload="metadata"
  className="aspect-video w-full rounded-2xl bg-black object-contain"
>
  <source src="/Ankhibrdy.mp4" type="video/mp4" />
  Your browser does not support video playback.
</video>
              </div>

              <p className="mt-5 font-hand text-xl text-white/50">
                Just for you, with lot lot looooooooooooooooooot of love.❤️
              </p>
                 <p className="mx-auto mt-6 max-w-xl px-4 text-sm leading-relaxed text-white/60 sm:text-base">
                Nan nin pakdallee edini sooo 🥹❤️ feel free to express whatever you're feelinggg… laugh, smile, get emotional, anythinggg! And yesss, I'm always free for hugssss 🤗🫂 Heheee! ❤️
              </p>
            </motion.div>
          </section>
        </motion.main>
      )}
    </>
  )
}
