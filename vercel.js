/**
 * Programmatic Vercel configuration (the .js form of vercel.ts).
 * Vercel accepts only one config file, so do not add a vercel.json next to it.
 * https://vercel.com/docs/project-configuration/vercel-ts
 */
const immutable = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }]
const revalidate = [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }]

export const config = {
  framework: null,
  installCommand: 'npm install',
  buildCommand: 'npm run build',
  outputDirectory: 'dist/pwa',
  cleanUrls: true,
  trailingSlash: false,

  // Static files win over rewrites, so only app routes fall through to index.html.
  rewrites: [{ source: '/((?!assets/|icons/|sw\\.js|manifest\\.json).*)', destination: '/index.html' }],

  headers: [
    { source: '/assets/(.*)', headers: immutable },
    { source: '/sw.js', headers: revalidate },
    { source: '/manifest.json', headers: revalidate },
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
      ]
    }
  ]
}
