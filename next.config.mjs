import { withContentCollections } from "@content-collections/next";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // GitHub Pages: fully static export (plain HTML/CSS/JS in ./out).
  // Custom domain shifat.pro.bd at root, so no basePath.
  // If this ever moves to a project page subpath
  // (username.github.io/repo-name), set basePath: "/repo-name"
  // and assetPrefix: "/repo-name" here.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // NOTE: the original async headers() security headers were removed —
  // custom headers are not supported by static export / GitHub Pages.
};

// withContentCollections must be the outermost plugin
export default withContentCollections(nextConfig);
