import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Next 16 `next dev` would otherwise create/update a managed AGENTS.md in the
  // project root; keep the checkout clean as it was on Next 15.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
}

export default nextConfig
