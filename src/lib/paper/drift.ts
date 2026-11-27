/**
 * How far the pages have turned. The paper's wash slides with it, and only
 * with it: a turn eases the value one step on along the app's Glide.
 */
type Listener = (value: number) => void

const listeners = new Set<Listener>()
let value = 0
let frame = 0

export function currentDrift() {
  return value
}

export function onDrift(listener: Listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function publish(next: number) {
  value = next
  for (const listener of listeners) listener(value)
}

// Critically damped, as the app's Glide: 1 - e^-wt (1 + wt).
function glide(t: number) {
  const w = 2 * Math.PI * t
  return t >= 1 ? 1 : 1 - Math.exp(-w) * (1 + w)
}

export function turnPage(duration = 1400) {
  cancelAnimationFrame(frame)
  const from = value
  const to = Math.round(from) + 1
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    publish(to)
    return
  }
  const start = performance.now()
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration)
    publish(from + (to - from) * glide(t))
    if (t < 1) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
}
