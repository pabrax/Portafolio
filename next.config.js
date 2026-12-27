/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cloudflare Workers Builds sets WORKERS_CI and serves the site as static files (wrangler.jsonc).
  ...(process.env.WORKERS_CI === '1' && { output: 'export', images: { unoptimized: true } }),
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
}

module.exports = nextConfig
