import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Lullaby } from './lullaby'

/** Drop a song at public/music/song.mp3 and it will be used instead of the generated lullaby. */
const SONG_URL = '/music/song.mp3'
const SONG_VOLUME = 0.35

interface Engine {
  prime(): void
  start(): Promise<void>
  stop(): void
}

class SongEngine implements Engine {
  private audio: HTMLAudioElement
  private fade: number | undefined

  constructor(url: string) {
    this.audio = new Audio(url)
    this.audio.loop = true
    this.audio.preload = 'auto'
    this.audio.volume = 0
  }

  prime() {
    // Playing (silently) inside a user gesture unlocks the element for later playback on iOS.
    this.audio
      .play()
      .then(() => {
        if (!this.fade) this.audio.pause()
      })
      .catch(() => {})
  }

  async start() {
    await this.audio.play()
    this.fadeTo(SONG_VOLUME, 5000)
  }

  stop() {
    this.fadeTo(0, 1200, () => this.audio.pause())
  }

  private fadeTo(target: number, ms: number, done?: () => void) {
    window.clearInterval(this.fade)
    const from = this.audio.volume
    const started = performance.now()
    this.fade = window.setInterval(() => {
      const p = Math.min(1, (performance.now() - started) / ms)
      this.audio.volume = from + (target - from) * p
      if (p === 1) {
        window.clearInterval(this.fade)
        this.fade = undefined
        done?.()
      }
    }, 50)
  }
}

type MusicState = {
  playing: boolean
  /** True when the browser refused to autoplay; the toggle nudges her to tap. */
  blocked: boolean
  /** Call synchronously inside a click/submit handler. */
  prime: () => void
  /** Start the music unless she has switched it off herself. */
  play: () => void
  toggle: () => void
}

const MusicContext = createContext<MusicState | null>(null)

export function MusicProvider({ children }: { children: ReactNode }) {
  const engine = useRef<Engine>(new Lullaby())
  const started = useRef(false)
  const mutedByHer = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    fetch(SONG_URL, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') ?? ''
        if (res.ok && type.startsWith('audio') && !started.current) engine.current = new SongEngine(SONG_URL)
      })
      .catch(() => {})
  }, [])

  const start = useCallback(() => {
    started.current = true
    engine.current
      .start()
      .then(() => {
        setPlaying(true)
        setBlocked(false)
      })
      .catch(() => setBlocked(true))
  }, [])

  const prime = useCallback(() => engine.current.prime(), [])

  const play = useCallback(() => {
    if (!mutedByHer.current) start()
  }, [start])

  const toggle = useCallback(() => {
    if (playing) {
      mutedByHer.current = true
      engine.current.stop()
      setPlaying(false)
    } else {
      mutedByHer.current = false
      start()
    }
  }, [playing, start])

  const value = useMemo(() => ({ playing, blocked, prime, play, toggle }), [playing, blocked, prime, play, toggle])
  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>
}

export function useMusic() {
  const ctx = useContext(MusicContext)
  if (!ctx) throw new Error('useMusic must be used inside <MusicProvider>')
  return ctx
}
