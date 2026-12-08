/** @type {import('next').NextConfig} */
// BASE_PATH is set when hosting under a sub-path, e.g. GitHub Pages (/repo-name).
const basePath = process.env.BASE_PATH || '';

const nextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
