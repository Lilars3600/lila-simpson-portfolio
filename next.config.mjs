/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['*.run.app', 'localhost'],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
