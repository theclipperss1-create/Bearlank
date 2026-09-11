/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/Bearlank',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  reactCompiler: true,
};

export default nextConfig;
