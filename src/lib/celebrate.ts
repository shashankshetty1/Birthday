import confetti from 'canvas-confetti'

const COLORS = ['#ff7eb6', '#ffd86b', '#b69cff', '#7ee8c7', '#ffb38a', '#ffffff']

export function celebrate(durationMs = 2600) {
  const end = Date.now() + durationMs

  confetti({ particleCount: 140, spread: 90, startVelocity: 45, origin: { y: 0.6 }, colors: COLORS })

  const frame = () => {
    confetti({ particleCount: 4, angle: 60, spread: 60, origin: { x: 0, y: 0.75 }, colors: COLORS })
    confetti({ particleCount: 4, angle: 120, spread: 60, origin: { x: 1, y: 0.75 }, colors: COLORS })
    if (Date.now() < end) requestAnimationFrame(frame)
  }
  frame()
}
