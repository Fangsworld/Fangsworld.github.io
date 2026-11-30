import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: '/projects/logic-map', destination: '/projects/logic-playground', permanent: true }]
  },
}

export default nextConfig
