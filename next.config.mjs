/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/v3',
  assetPrefix: '/v3/',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
