/**
 * Promise wrapper around the engine worker. Requests run one at a time.
 * A request with a `channel` replaces a queued one on the same channel (the replaced one resolves to null),
 * so quick clicking through a game never builds up a backlog.
 */
import { Engine } from './core.js'
import { chooseMove } from './choose.js'

let worker, local, nextId = 1, busy = null
const queue = []

const runLocal = ({ type, args }) => {
  local ||= new Engine()
  if (type === 'think') return local.think(args)
  if (type === 'bot') return chooseMove(local, args.bot, args)
  local.clearHash()
  return null
}

function boot () {
  if (worker !== undefined) return
  try {
    worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' })
    worker.onmessage = ({ data }) => { if (busy && busy.id === data.id) { const j = busy; busy = null; j.resolve(data.result); pump() } }
    worker.onerror = () => {
      // Workers can be blocked by the host page: fall back to the main thread.
      worker = null
      if (busy) { const j = busy; busy = null; queue.unshift(j) }
      pump()
    }
  } catch { worker = null }
}

function pump () {
  if (busy || !queue.length) return
  boot()
  busy = queue.shift()
  const job = busy
  if (worker) worker.postMessage({ id: job.id, type: job.type, args: JSON.parse(JSON.stringify(job.args || {})) })
  else setTimeout(() => { const r = runLocal(job); busy = null; job.resolve(r); pump() }, 20)
}

function request (type, args, channel) {
  return new Promise(resolve => {
    if (channel) {
      const i = queue.findIndex(q => q.channel === channel)
      if (i >= 0) queue.splice(i, 1)[0].resolve(null)
    }
    queue.push({ id: nextId++, type, args, channel, resolve })
    pump()
  })
}

export const think = (args, channel) => request('think', args, channel)
export const botMove = (args) => request('bot', args)
export const resetEngine = () => request('reset')
