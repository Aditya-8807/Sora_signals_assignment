import type { NextConfig } from 'next'

// Static export: the whole site is prerendered to plain HTML in out/,
// so it can be hosted on Vercel, Netlify or GitHub Pages with no server.
// BASE_PATH is only set for GitHub Pages project sites ("/<repo>").
const basePath = process.env.BASE_PATH || undefined

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
}

export default nextConfig
