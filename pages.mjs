import { execFileSync } from "node:child_process";
execFileSync(
  process.execPath,
  ["node_modules/next/dist/bin/next", "build", "--webpack"],
  { stdio: "inherit", env: { ...process.env, PAGES_PATH: "/ExpectMatch" } },
);
