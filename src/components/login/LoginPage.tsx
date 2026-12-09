import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PasswordGame from './PasswordGame'
import SuccessMessage from './SuccessMessage'
import { celebrate } from '../../lib/celebrate'

const ENTER_DELAY_MS = 3800

type Props = { onEnter: () => void; onUnlock?: () => void }

export default function LoginPage({ onEnter, onUnlock }: Props) {
  const [unlocked, setUnlocked] = useState(false)

  useEffect(() => {
    if (!unlocked) return
    celebrate()
    const t = setTimeout(onEnter, ENTER_DELAY_MS)
    return () => clearTimeout(t)
  }, [unlocked, onEnter])

  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-12">
      <motion.section
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-9"
      >
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 rotate-[-4deg] whitespace-nowrap rounded-full bg-butter px-4 py-1 text-sm font-semibold text-night shadow-lg">
          102 Kg avrigee!! 
        </span>

        <AnimatePresence mode="wait">
          {unlocked ? (
            <motion.div key="yay" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <SuccessMessage />
            </motion.div>
          ) : (
            <motion.div key="gate" exit={{ opacity: 0, scale: 0.95, filter: 'blur(6px)' }} transition={{ duration: 0.3 }}>
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="mt-3 text-center text-4xl font-bold sm:text-5xl"
              >
                Hyyyy <span className="text-gradient">Ankhiiiiii </span>{' '}
                <motion.span
                  className="inline-block"
                  animate={{ rotate: [0, -12, 12, -6, 0] }}
                  transition={{ delay: 1, duration: 0.8, repeat: Infinity, repeatDelay: 3 }}
                >
                  👀
                </motion.span>
                ❤️
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-3 text-center text-white/70"
              >
                This is a login... because obviously no one else is allowed in Heheee 😌
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="my-6 rounded-2xl border border-dashed border-lilac/40 bg-lilac/10 p-4 text-center"
              >
                <p className="font-medium">I won't tell you the password. It's a game — you have to guess it smarttyy😏</p>
                <p className="mt-2 font-hand text-2xl text-butter">
                  <span className="font-display text-sm font-semibold uppercase tracking-widest text-butter/80">Hint:</span>{' '}
                  It's something I call you Alwayssssss.
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
                <PasswordGame
                  unlocked={unlocked}
                  onUnlock={() => {
                    onUnlock?.()
                    setUnlocked(true)
                  }}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>
    </main>
  )
}
