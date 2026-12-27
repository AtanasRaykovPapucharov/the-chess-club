/** Short synthesised sounds: no audio files to download. */
let ctx
const tone = (freq, at, len, type = 'sine', gain = 0.12, slide = 0) => {
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at
  o.type = type; o.frequency.setValueAtTime(freq, t)
  if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + len)
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + len)
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len + 0.02)
}
const SOUNDS = {
  move: () => { tone(210, 0, 0.07, 'triangle', 0.3, 0.6) },
  capture: () => { tone(260, 0, 0.05, 'square', 0.08, 0.5); tone(150, 0.02, 0.1, 'triangle', 0.3, 0.6) },
  check: () => { tone(620, 0, 0.09, 'triangle', 0.16); tone(620, 0.12, 0.12, 'triangle', 0.16) },
  good: () => { tone(523, 0, 0.12); tone(659, 0.09, 0.12); tone(784, 0.18, 0.22) },
  bad: () => { tone(196, 0, 0.18, 'triangle', 0.16, 0.8) },
  clock: () => { tone(900, 0, 0.03, 'square', 0.05) },
  end: () => { tone(392, 0, 0.2); tone(523, 0.14, 0.2); tone(659, 0.28, 0.4) }
}
export const play = (name, enabled = true) => {
  if (!enabled) return
  try {
    ctx ||= new (window.AudioContext || window.webkitAudioContext)()
    if (ctx.state === 'suspended') ctx.resume()
    SOUNDS[name]?.()
  } catch { /* no audio here */ }
}
