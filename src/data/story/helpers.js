/** A story page. `choices` is a list of c(), or null when a puzzle, match or route decides what comes next. */
export const n = (id, ch, bg, en, choices, extra = {}) => ({ id, ch, text: { bg, en }, choices: choices || [], ...extra })

/**
 * A choice. `fx` adds to courage, focus, mira, kalin, viki; `fx.set` raises a flag.
 * opts: `if(state)` hides the choice, `once` hides it after it has been taken.
 */
export const c = (bg, en, to, fx = {}, opts = {}) => ({ t: { bg, en }, to, fx, ...opts })
