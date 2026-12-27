/** Deterministic helpers so that everybody gets the same daily challenge. */
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const dayNumber = (key) => Math.round(new Date(key + 'T12:00:00Z').getTime() / 864e5)
export const seeded = (seed) => {
  let t = (seed * 2654435761) >>> 0
  return () => {
    t = (t + 0x6D2B79F5) >>> 0
    let r = Math.imul(t ^ t >>> 15, 1 | t)
    r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r
    return ((r ^ r >>> 14) >>> 0) / 4294967296
  }
}
export const pickSome = (list, n, rnd) => {
  const pool = list.slice(), out = []
  while (out.length < n && pool.length) out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0])
  return out
}
export const shuffle = (list, rnd = Math.random) => pickSome(list, list.length, rnd)
