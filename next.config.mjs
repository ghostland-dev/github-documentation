/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

// GitHub Pages serves a static export of the app
const pagesConfig = {
  ...nextConfig,
  output: "export",
  basePath: "/github-documentation",
  trailingSlash: true,
  images: { unoptimized: true },
}

export default process.env.GITHUB_PAGES ? pagesConfig : nextConfig
