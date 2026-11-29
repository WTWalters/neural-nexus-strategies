// Static export: `next build` writes plain HTML/CSS/JS to ./out, served by `serve`.
// No Node server, no API routes, no backend.
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
};

module.exports = nextConfig;
