/** Ink-and-paper portraits of the club members (viewBox 0 0 100 100). */
const I = '#18214F', S = '#FFE3D3'
const eyes = '<circle cx="41" cy="50" r="2.6" fill="#18214F" stroke="none"/><circle cx="59" cy="50" r="2.6" fill="#18214F" stroke="none"/>'
const smile = (d = 5) => `<path fill="none" d="M43 61q7 ${d} 14 0"/>`
const nose = '<path fill="none" d="M50 51l-2.5 6h3"/>'
const head = `<path fill="${S}" d="M31 44c0-13 8-21 19-21s19 8 19 21v7c0 13-9 21-19 21s-19-8-19-21Z"/>`
const ears = `<circle cx="31" cy="51" r="4.5" fill="${S}"/><circle cx="69" cy="51" r="4.5" fill="${S}"/>`
const body = (c) => `<path fill="${c}" d="M12 102c1-16 13-23 28-25h20c15 2 27 9 28 25Z"/><path fill="${S}" d="M42 68v10q8 7 16 0V68Z"/>`
const glasses = '<g fill="#fff" fill-opacity=".55"><circle cx="41" cy="50" r="7.5"/><circle cx="59" cy="50" r="7.5"/></g><path fill="none" d="M48.5 50h3"/>'

export const FACES = {
  dani: { bg: '#F9DE73', art: body('#7FB8E8') + ears + head + '<path fill="#C97B3C" d="M30 45c-3-14 5-26 20-26 4-6 10-4 9 0 10 3 14 14 11 26-3-5-5-9-8-11-6 3-22 3-26-1-3 4-5 7-6 12Z"/>' + eyes + nose + '<path fill="#fff" d="M42 60h16c-1 6-5 8-8 8s-7-2-8-8Z"/><path fill="#18214F" stroke="none" d="M47.5 61h4v4h-4z"/><circle cx="37" cy="57" r="1" fill="#C97B3C" stroke="none"/><circle cx="63" cy="57" r="1" fill="#C97B3C" stroke="none"/>' },
  veska: { bg: '#F6C9D6', art: '<circle cx="50" cy="16" r="10" fill="#B9BED6"/>' + body('#8E6BB8') + ears + head + '<path fill="#B9BED6" d="M29 48c-4-16 6-28 21-28s25 12 21 28c-3-8-9-14-21-15-12 1-18 7-21 15Z"/>' + glasses + eyes + nose + smile(5) + '<path fill="none" d="M33 53c-4 10-2 20 4 26M67 53c4 10 2 20-4 26" stroke-dasharray="1 4"/>' },
  kalin: { bg: '#C9D4FA', art: body('#4E7F70') + ears + head + '<path fill="#5A3B2A" d="M29 46c-2-16 7-27 21-27 13 0 22 9 21 26l-6-9c-9 1-17-1-22-5-2 5-7 8-10 8Z"/>' + glasses + eyes + nose + '<path fill="none" d="M44 62h12"/>' },
  mira: { bg: '#F6C9D6', art: '<path fill="#2B2440" d="M26 82c-6-24-6-64 24-64s30 40 24 64Z"/>' + body('#3246C8') + head + '<path fill="#2B2440" d="M30 48c-2-16 6-27 20-27s22 11 20 27c-4-6-6-10-8-15-8 5-20 5-24-1-3 5-6 10-8 16Z"/>' + eyes + '<path fill="none" d="M36 43l8 2M64 43l-8 2"/>' + nose + '<path fill="none" d="M43 61q9 7 15-2"/>' + '<path fill="#D93A4E" d="M34 73c9 7 23 7 32 0l3 9c-12 7-26 7-38 0Z"/><path fill="#D93A4E" d="M58 82l9-2 3 20H59Z"/>' },
  ogi: { bg: '#C9D4FA', art: body('#18214F') + ears + head + '<path fill="#E3B24C" d="M31 42c-1-7 0-11 3-14l-2-8 9 4 3-8 7 7 7-6 2 8 8-2-2 8c4 4 4 7 3 11l-6-7H37Z"/>' + eyes + '<path fill="none" d="M36 42l9-1M55 41l9 3"/>' + nose + '<path fill="none" d="M44 62q8 2 13-3"/><path fill="none" stroke="#F9DE73" d="M42 80v14M58 80v14"/>' },
  viki: { bg: '#CFE6DC', art: '<path fill="#D9A15B" d="M66 28c14 0 16 18 11 34-3 9-1 14 3 18-12 2-17-8-16-20Z"/>' + body('#18214F') + ears + head + '<path fill="#D9A15B" d="M30 46c-2-16 7-27 20-27s22 11 20 27c-5-3-8-8-9-14-9 6-20 7-26 5-2 3-4 6-5 9Z"/>' + eyes + '<path fill="none" d="M37 43h7M56 43h7"/>' + nose + '<path fill="none" d="M45 62q5 2 10 0"/><path fill="none" stroke="#F9DE73" d="M42 80v14M58 80v14"/>' },
  viktor: { bg: '#CFE6DC', art: body('#6B7291') + ears + head + '<path fill="#E8EAF3" d="M30 48l1-9h38l1 9-4-4H34Z"/><path fill="#4A5170" d="M24 38h52l-3 5H27Z"/><path fill="#4A5170" d="M33 38c0-14 4-20 17-20s17 6 17 20Z"/><path fill="none" stroke="#F9DE73" d="M34 34h32"/>' + eyes + '<path fill="none" d="M36 45h8M56 45h8"/>' + nose + '<path fill="none" d="M44 64h12"/><path fill="none" d="M38 58l-2 5M62 58l2 5"/>' },
  stoyan: { bg: '#F9DE73', art: body('#A8553A') + ears + head + '<path fill="#fff" d="M30 48c-5-4-5-12 0-17 2 7 1 12 0 17ZM70 48c5-4 5-12 0-17-2 7-1 12 0 17Z"/><path fill="none" d="M42 29q8-3 16 0M40 34q10-3 20 0"/>' + glasses + eyes + nose + '<path fill="#fff" d="M50 58c-7-4-14 0-17 6 7 3 13 2 17-1 4 3 10 4 17 1-3-6-10-10-17-6Z"/><path fill="none" stroke="#F9DE73" d="M50 82v16"/>' }
}
