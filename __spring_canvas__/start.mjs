import { spawn } from "node:child_process";
const child = spawn("node_modules/.bin/gulp", ["develop-demo"], {
  stdio: "inherit",
  env: { ...process.env, SKIP_FETCH_NIGHTLY_TRANSLATIONS: "1" },
});
child.on("exit", (code) => process.exit(code ?? 1));
for (const s of ["SIGTERM", "SIGINT"]) process.on(s, () => child.kill(s));
