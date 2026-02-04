/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    esmExternals: "loose"
  },
  transpilePackages: ["@splinetool/react-spline"],
  webpack: (config) => {
    config.resolve.conditionNames = [
      "import",
      "require",
      "node",
      "default"
    ];
    return config;
  }
};

export default nextConfig;
