import type { NextConfig } from 'next'

const config: NextConfig = {
  // Plain HTML in out/, deployed to Kodena as static files.
  output: 'export',
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
}

export default config
