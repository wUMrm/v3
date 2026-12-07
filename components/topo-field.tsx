type Peak = { x: number; y: number; levels: number; step: number; phase: number }

function ring(cx: number, cy: number, r: number, phase: number) {
  const steps = 96
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2
    const k =
      1 +
      0.14 * Math.sin(3 * a + phase) +
      0.08 * Math.sin(5 * a - 1.7 * phase) +
      0.05 * Math.sin(9 * a + 0.6 * phase)
    const x = cx + r * k * Math.cos(a) * 1.35
    const y = cy + r * k * Math.sin(a)
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return `${d}Z`
}

function wave(baseY: number, phase: number, width: number) {
  const steps = 80
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * width
    const y =
      baseY +
      9 * Math.sin(x / 140 + phase) +
      5 * Math.sin(x / 61 - phase * 1.3) +
      3 * Math.sin(x / 23 + phase * 0.7)
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return d
}

const heroPeaks: Peak[] = [
  { x: 880, y: 300, levels: 15, step: 24, phase: 0.4 },
  { x: 160, y: 640, levels: 9, step: 28, phase: 2.1 },
]

type Worm = { d: string; color: string; duration: number; delay: number }

function HeroField() {
  const rings = heroPeaks.flatMap((p, pi) =>
    Array.from({ length: p.levels }, (_, l) => ({
      key: `${pi}-${l}`,
      d: ring(p.x, p.y, 18 + l * p.step, p.phase + l * 0.12),
      index: l % 5 === 4,
    })),
  )

  const worms: Worm[] = [
    { d: ring(880, 300, 18 + 5 * 24, 0.4 + 5 * 0.12), color: 'var(--primary)', duration: 18, delay: 0 },
    { d: ring(880, 300, 18 + 10 * 24, 0.4 + 10 * 0.12), color: 'var(--accent)', duration: 26, delay: -9 },
    { d: ring(160, 640, 18 + 4 * 28, 2.1 + 4 * 0.12), color: 'var(--primary)', duration: 14, delay: -4 },
  ]

  return (
    <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <g className="topo-breathe">
        {rings.map((r) => (
          <path
            key={r.key}
            d={r.d}
            fill="none"
            stroke="var(--foreground)"
            strokeOpacity={r.index ? 0.28 : 0.13}
            strokeWidth={r.index ? 1.4 : 1}
          />
        ))}
        {worms.map((w) => (
          <path
            key={w.d.slice(0, 24)}
            d={w.d}
            pathLength={1000}
            fill="none"
            stroke={w.color}
            strokeWidth={3}
            strokeLinecap="round"
            className="worm-crawl"
            style={{ animationDuration: `${w.duration}s`, animationDelay: `${w.delay}s` }}
          />
        ))}
      </g>
    </svg>
  )
}

function BandField() {
  const lines = Array.from({ length: 9 }, (_, i) => wave(18 + i * 16, i * 0.35, 1200))
  return (
    <svg viewBox="0 0 1200 160" preserveAspectRatio="none" className="h-full w-full">
      {lines.map((d, i) => (
        <path
          key={d.slice(0, 20)}
          d={d}
          fill="none"
          stroke="var(--foreground)"
          strokeOpacity={i % 4 === 3 ? 0.35 : 0.16}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <path
        d={lines[4]}
        pathLength={1000}
        fill="none"
        stroke="var(--primary)"
        strokeWidth={3}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="worm-crawl"
        style={{ animationDuration: '22s' }}
      />
    </svg>
  )
}

export function TopoField({ variant, className }: { variant: 'hero' | 'band'; className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      {variant === 'hero' ? <HeroField /> : <BandField />}
    </div>
  )
}
