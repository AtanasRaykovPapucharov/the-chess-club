/** Small Pinia plugin: stores that define `persist: true` are mirrored to localStorage. */
const PREFIX = 'chess-club:'

const read = (key) => { try { return JSON.parse(localStorage.getItem(PREFIX + key)) } catch { return null } }
const write = (key, value) => { try { localStorage.setItem(PREFIX + key, JSON.stringify(value)) } catch { /* private mode or full storage */ } }

export function persist ({ store, options }) {
  if (!options.persist) return
  const saved = read(store.$id)
  if (saved && typeof saved === 'object') {
    // keep new default keys when the saved copy is older than the app
    for (const [k, v] of Object.entries(saved)) {
      if (!(k in store.$state)) continue
      const cur = store.$state[k]
      const plain = (x) => x && typeof x === 'object' && !Array.isArray(x)
      store.$state[k] = plain(cur) && plain(v) ? { ...cur, ...v } : v
    }
  }
  let timer = null
  const flush = () => { clearTimeout(timer); timer = null; write(store.$id, store.$state) }
  store.$subscribe(() => { if (!timer) timer = setTimeout(flush, 250) }, { detached: true })
  if (typeof window !== 'undefined') window.addEventListener('pagehide', () => { if (timer) flush() })
}
