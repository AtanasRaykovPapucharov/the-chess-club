import { Engine } from './core.js'
import { chooseMove } from './choose.js'

const engine = new Engine()

self.onmessage = ({ data: { id, type, args } }) => {
  let result = null
  try {
    if (type === 'think') result = engine.think(args)
    else if (type === 'bot') result = chooseMove(engine, args.bot, args)
    else if (type === 'reset') engine.clearHash()
  } catch (e) { result = { error: String(e) } }
  self.postMessage({ id, result })
}
