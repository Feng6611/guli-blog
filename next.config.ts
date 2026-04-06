import type { NextConfig } from "next";

/** GitHub Pages 项目站路径为 /<repo>，在 CI 中设置 BASE_PATH=/guli-blog */
const basePath = process.env.BASE_PATH?.trim() || "";

const nextConfig: NextConfig = {
  output: "export",
  ...(basePath ? { basePath } : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
