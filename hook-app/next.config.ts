import path from "node:path";
import type { NextConfig } from "next";

const config: NextConfig = {
  // The parent folder is another project with its own lockfile.
  turbopack: { root: path.resolve(".") },
  outputFileTracingRoot: path.resolve("."),
  // Transcripts are read from disk at runtime, so ship them with the function.
  outputFileTracingIncludes: { "/api/hooks": ["./transcripts/**/*.txt"] },
};

export default config;
