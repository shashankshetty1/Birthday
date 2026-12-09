import { useMemo } from 'react'

const BALLOON_COLORS = ['#ff7eb6', '#ffd86b', '#b69cff', '#7ee8c7', '#ffb38a']

function Balloon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 40 70" className="h-full w-full" aria-hidden>
      <ellipse cx="20" cy="20" rx="16" ry="19" fill={color} />
      <ellipse cx="14" cy="13" rx="4" ry="6" fill="#fff" opacity="0.35" />
      <path d="M18 38 L22 38 L20 42 Z" fill={color} />
      <path d="M20 42 Q16 52 21 60 T20 70" stroke="#fff" strokeOpacity="0.35" strokeWidth="1" fill="none" />
    </svg>
  )
}

/** Soft party-at-night background: glowing blobs, twinkles and a few drifting balloons. */
export default function Backdrop() {
  const stars = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2.5 + 1,
        delay: Math.random() * 3,
      })),
    [],
  )

  const balloons = useMemo(
    () =>
      [8, 22, 78, 91, 60].map((left, i) => ({
        id: i,
        left,
        top: [70, 15, 65, 20, 85][i],
        size: [44, 32, 52, 36, 28][i],
        color: BALLOON_COLORS[i % BALLOON_COLORS.length],
        delay: i * 1.3,
      })),
    [],
  )

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-night">
      <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-blush/25 blur-3xl" />
      <div className="absolute -right-24 top-1/3 h-[24rem] w-[24rem] rounded-full bg-lilac/25 blur-3xl" />
      <div className="absolute -bottom-40 left-1/4 h-[26rem] w-[26rem] rounded-full bg-peach/20 blur-3xl" />

      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
        />
      ))}

      {balloons.map((b) => (
        <div
          key={b.id}
          className="absolute opacity-40 animate-float"
          style={{ left: `${b.left}%`, top: `${b.top}%`, width: b.size, height: b.size * 1.75, animationDelay: `${b.delay}s` }}
        >
          <Balloon color={b.color} />
        </div>
      ))}
    </div>
  )
}
