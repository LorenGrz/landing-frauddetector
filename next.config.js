/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // static site — deployed to GitHub Pages, no Node server
  images: { unoptimized: true }, // next/image optimization needs a server; static export has none
  trailingSlash: true,
  basePath: process.env.GITHUB_ACTIONS ? '/landing-frauddetector' : '',
  // Inline GITHUB_ACTIONS into the client bundle too, so the base-path helpers that prefix the
  // kit's scripts and files under public/ get '/landing-…' in the browser, not only on the server.
  env: { GITHUB_ACTIONS: process.env.GITHUB_ACTIONS ?? '' },
};

module.exports = nextConfig;
