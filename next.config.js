/** @type {import('next').NextConfig} */
const path = require('path')

const nextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.join(__dirname),
  compiler: {
    styledComponents: true,
  },
  sassOptions: {
    includePaths: ['./src/styles'],
  },
}

module.exports = nextConfig
