// Runs the virtual environment's Python with the given arguments, on any OS.
// Example: node scripts/venv-run.mjs -m uvicorn backend.main:app --port 8000
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { ROOT, VENV_PYTHON } from "./venv.mjs";

if (!existsSync(VENV_PYTHON)) {
  console.error(
    "\n✖ Python environment not found. Run this first:\n\n    npm run setup\n",
  );
  process.exit(1);
}

const child = spawn(VENV_PYTHON, process.argv.slice(2), {
  cwd: ROOT,
  stdio: "inherit",
});

// Ctrl+C reaches the Python process directly; wait for it to shut down cleanly.
process.on("SIGINT", () => {});
// When another tool stops us (e.g. concurrently), pass the stop request on.
process.on("SIGTERM", () => child.kill("SIGTERM"));

child.on("error", (err) => {
  console.error(`✖ Could not start Python: ${err.message}`);
  process.exit(1);
});
child.on("exit", (code, signal) => process.exit(code ?? (signal ? 1 : 0)));
