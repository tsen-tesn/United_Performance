import { defineConfig } from "vite";

const [owner, repository] = (process.env.GITHUB_REPOSITORY || "").split("/");
const isUserSite = repository?.toLowerCase() === `${owner?.toLowerCase()}.github.io`;

export default defineConfig({
  esbuild: {
    jsx: "automatic",
  },
  base: process.env.GITHUB_ACTIONS === "true" && repository && !isUserSite
    ? `/${repository}/`
    : "/",
});
