import type { NextConfig } from "next";
import { execSync } from "node:child_process";

const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? "/portifolio-joao" : "";

function commit() {
  if (process.env.VERCEL_GIT_COMMIT_SHA) return process.env.VERCEL_GIT_COMMIT_SHA;
  try {
    return execSync("git rev-parse HEAD").toString().trim();
  } catch {
    return "local";
  }
}

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_COMMIT: commit(),
    NEXT_PUBLIC_BUILD_TIME: new Date().toISOString(),
    NEXT_PUBLIC_REGION: process.env.VERCEL_REGION ?? process.env.VERCEL_ENV ?? "local",
  },
  reactStrictMode: true,
};

export default config;
