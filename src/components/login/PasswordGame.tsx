import { useRef, useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { isCorrectGuess } from '../../lib/gate'

const WRONG_MESSAGES = [
  { title: "Sorryyy 😭 you're wronggg!", body: 'Brooo, I literally gave you a hint 💀 Try again.' },
  { title: 'Nopeee 🙅‍♀️', body: 'Think harder… what do I ALWAYS call you? 🤨' },
  { title: 'Still wrong 😭😭', body: "Ankitha. Ma'am. Read. The. Hint. 💀" },
  { title: "I'm judging you rn 😐", body: "It's literally something I call you. Every. Single. Time." },
]

type Props = { onUnlock: () => void; unlocked: boolean }

export default function PasswordGame({ onUnlock, unlocked }: Props) {
  const [guess, setGuess] = useState('')
  const [misses, setMisses] = useState(0)
  const [shakeKey, setShakeKey] = useState(0)
  const [nudge, setNudge] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const wrong = misses > 0 ? WRONG_MESSAGES[(misses - 1) % WRONG_MESSAGES.length] : null
  const hasError = !!wrong && !nudge

  function submit(e: FormEvent) {
    e.preventDefault()
    if (unlocked) return
    if (!guess.trim()) {
      setNudge(true)
      setShakeKey((k) => k + 1)
      inputRef.current?.focus()
      return
    }
    if (isCorrectGuess(guess)) {
      onUnlock()
      return
    }
    setNudge(false)
    setMisses((m) => m + 1)
    setShakeKey((k) => k + 1)
    setGuess('')
    inputRef.current?.focus()
  }

  return (
    <form onSubmit={submit} className="w-full" noValidate>
      <div className="mb-3 flex items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-white/50">
        <span>🎮 Level 1 · The Gate</span>
        <span className="tabular-nums">tries: {misses}</span>
      </div>

      <div
        key={shakeKey}
        className={`${shakeKey ? 'animate-shake' : ''} flex items-center gap-2 rounded-2xl border-2 bg-white/5 p-2 pl-4 transition-colors duration-300 focus-within:bg-white/10 ${
          hasError
            ? 'border-blush shadow-[0_0_0_4px_rgba(255,126,182,0.18)]'
            : 'border-white/15 focus-within:border-lilac focus-within:shadow-[0_0_0_4px_rgba(182,156,255,0.2)]'
        }`}
      >
        <span className="text-xl" aria-hidden>
          {unlocked ? '🔓' : '🔒'}
        </span>
        <label htmlFor="secret" className="sr-only">
          Secret password
        </label>
        <input
          ref={inputRef}
          id="secret"
          type="password"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          autoFocus
          disabled={unlocked}
          value={guess}
          onChange={(e) => {
            setGuess(e.target.value)
            setNudge(false)
          }}
          placeholder="type your guess…"
          className="min-w-0 flex-1 bg-transparent py-2 text-lg tracking-widest text-white outline-none placeholder:tracking-normal placeholder:text-white/35"
        />
        <motion.button
          type="submit"
          disabled={unlocked}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
          className="shrink-0 cursor-pointer rounded-xl bg-gradient-to-r from-blush via-peach to-butter px-4 py-2.5 font-semibold text-night shadow-lg shadow-blush/30 disabled:cursor-default sm:px-5"
        >
          Unlock ✨
        </motion.button>
      </div>

      <div className="mt-4 min-h-[4.5rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          {nudge ? (
            <motion.p
              key="nudge"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center text-white/70"
            >
              Umm… you have to actually type something 🙄
            </motion.p>
          ) : wrong ? (
            <motion.div
              key={misses}
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              className="text-center"
            >
              <p className="text-lg font-semibold text-blush">{wrong.title}</p>
              <p className="font-hand text-2xl leading-tight text-white/80">{wrong.body}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </form>
  )
}
