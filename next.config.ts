import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  async redirects() {
    return [{ source: "/", destination: "/ar", permanent: false }];
  },
};
export default config;
