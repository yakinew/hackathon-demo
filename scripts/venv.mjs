// Shared helpers: where the project's Python virtual environment lives on each OS.
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = fileURLToPath(new URL("..", import.meta.url));
export const VENV_DIR = join(ROOT, ".venv");
export const IS_WINDOWS = process.platform === "win32";

// Windows puts executables in .venv\Scripts\, macOS/Linux in .venv/bin/
export const VENV_PYTHON = IS_WINDOWS
  ? join(VENV_DIR, "Scripts", "python.exe")
  : join(VENV_DIR, "bin", "python");
