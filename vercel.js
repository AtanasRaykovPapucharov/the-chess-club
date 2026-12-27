/**
 * Programmatic Vercel configuration (the .js form of vercel.ts).
 * Vercel accepts only one config file, so do not add a vercel.json next to it.
 * Keep every value written out in place: no variables, functions or spreads,
 * because Vercel's deploy step can read this object without running the file.
 * https://vercel.com/docs/project-configuration/vercel-ts
 */
export const config = {
  framework: null,
  installCommand: 'npm install',
  buildCommand: 'npm run build',
  outputDirectory: 'dist/pwa',
  cleanUrls: true,
  trailingSlash: false,

  // Static files win over rewrites, so only app routes fall through to index.html.
  rewrites: [
    { source: '/((?!assets/|icons/|sw\\.js|manifest\\.json).*)', destination: '/index.html' }
  ],

  headers: [
    {
      source: '/assets/(.*)',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }]
    },
    {
      source: '/sw.js',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }]
    },
    {
      source: '/manifest.json',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }]
    },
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
