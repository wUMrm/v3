/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/<new-repo-name>',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
