/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === 'true'
const repoBase = isGithubPages ? '/Portfolio' : ''

const nextConfig = {
  ...(isGithubPages ? { output: 'export', trailingSlash: true } : {}),
  basePath: repoBase,
  assetPrefix: repoBase ? `${repoBase}/` : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: repoBase,
  },
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
}

export default nextConfig
