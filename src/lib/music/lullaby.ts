/**
 * A soft, generated music-box lullaby (C – G/B – Am – F) used when no song file is provided.
 * Everything is synthesised with the Web Audio API, so there is nothing to download or license.
 */

const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12)

const PROGRESSION = [
  { bass: 48, tones: [60, 64, 67, 72, 76], melody: [79, 76] },
  { bass: 47, tones: [59, 62, 67, 71, 74], melody: [79, 74] },
  { bass: 45, tones: [57, 60, 64, 69, 72], melody: [76, 72] },
  { bass: 41, tones: [57, 60, 65, 69, 72], melody: [77, 72] },
]
const ARPEGGIO = [0, 1, 2, 3, 4, 3, 2, 1]
const STEP_SEC = 0.42
const STEPS_PER_CHORD = ARPEGGIO.length
const VOLUME = 0.22

export class Lullaby {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private bus: GainNode | null = null
  private timer: number | undefined
  private stopTimer: number | undefined
  private nextTime = 0
  private step = 0

  /** Must be called from a user gesture at least once so browsers allow sound. */
  prime() {
    if (!this.ctx) this.build()
    void this.ctx!.resume()
  }

  async start(fadeSec = 5) {
    this.prime()
    const ctx = this.ctx!
    await ctx.resume()
    if (ctx.state !== 'running') throw new Error('audio blocked')

    window.clearTimeout(this.stopTimer)
    this.ramp(VOLUME, fadeSec)
    if (this.timer !== undefined) return
    this.nextTime = ctx.currentTime + 0.1
    this.timer = window.setInterval(() => this.schedule(), 100)
  }

  stop(fadeSec = 1.2) {
    if (!this.ctx) return
    this.ramp(0, fadeSec)
    window.clearTimeout(this.stopTimer)
    this.stopTimer = window.setTimeout(() => {
      window.clearInterval(this.timer)
      this.timer = undefined
    }, fadeSec * 1000)
  }

  private build() {
    const ctx = new AudioContext()
    const master = ctx.createGain()
    master.gain.value = 0
    const tone = ctx.createBiquadFilter()
    tone.type = 'lowpass'
    tone.frequency.value = 2600
    tone.connect(master).connect(ctx.destination)

    const bus = ctx.createGain()
    bus.connect(tone)

    // A gentle echo gives the "music box in a big room" feel.
    const delay = ctx.createDelay()
    delay.delayTime.value = STEP_SEC * 1.5
    const feedback = ctx.createGain()
    feedback.gain.value = 0.35
    const wet = ctx.createGain()
    wet.gain.value = 0.3
    bus.connect(delay).connect(feedback).connect(delay)
    delay.connect(wet).connect(tone)

    this.ctx = ctx
    this.master = master
    this.bus = bus
  }

  private ramp(target: number, sec: number) {
    const g = this.master!.gain
    const now = this.ctx!.currentTime
    g.cancelScheduledValues(now)
    g.setValueAtTime(g.value, now)
    g.linearRampToValueAtTime(target, now + sec)
  }

  private note(freq: number, t: number, dur: number, vol: number, type: OscillatorType) {
    const ctx = this.ctx!
    const osc = ctx.createOscillator()
    osc.type = type
    osc.frequency.value = freq
    const env = ctx.createGain()
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(vol, t + 0.015)
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    osc.connect(env).connect(this.bus!)
    osc.start(t)
    osc.stop(t + dur + 0.05)
  }

  private schedule() {
    const ctx = this.ctx!
    while (this.nextTime < ctx.currentTime + 0.3) {
      const t = this.nextTime
      const chordIndex = Math.floor(this.step / STEPS_PER_CHORD) % PROGRESSION.length
      const chord = PROGRESSION[chordIndex]
      const i = this.step % STEPS_PER_CHORD
      const cycle = Math.floor(this.step / (STEPS_PER_CHORD * PROGRESSION.length))

      const f = mtof(chord.tones[ARPEGGIO[i]])
      this.note(f, t, 1.8, 0.1, 'triangle')
      this.note(f * 2, t, 0.9, 0.025, 'sine')

      if (i === 0) this.note(mtof(chord.bass), t, 3.2, 0.16, 'sine')
      // Every other pass, a simple melody floats on top so the loop doesn't feel repetitive.
      if (cycle % 2 === 1 && (i === 0 || i === 4)) this.note(mtof(chord.melody[i / 4]), t, 2.6, 0.07, 'triangle')

      this.nextTime += STEP_SEC
      this.step++
    }
  }
}
