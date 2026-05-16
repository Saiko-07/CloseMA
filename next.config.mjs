/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export — required for GitHub Pages (no Node.js server)
  output: "export",

  // GitHub Pages serves files from a sub-path when the repo name is not
  // the username.github.io root repo. Set this to your repo name, e.g.:
  //   basePath: "/internship-hiring-webpage",
  // Leave empty (or remove) if you're deploying to a custom domain or the
  // root Pages site (username.github.io).
  // basePath: "",

  // Trailing slash makes every page render as <path>/index.html which
  // GitHub Pages can resolve without a server-side redirect.
  // trailingSlash: true,

  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // next/image optimization requires a server; keep this true for static export
    unoptimized: true,
  },
}

export default nextConfig
