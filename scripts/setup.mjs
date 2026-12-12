// One-time setup that works on Windows, Linux and macOS:
// checks Node and Python versions, creates .venv and installs the Python packages.
import { spawnSync } from "node:child_process";
import { existsSync, rmSync } from "node:fs";
import { join } from "node:path";
import { IS_WINDOWS, ROOT, VENV_DIR, VENV_PYTHON } from "./venv.mjs";

const MIN_NODE = [20, 19];
const MIN_PYTHON = [3, 10];

const fail = (msg) => {
  console.error(`\n✖ ${msg}\n`);
  process.exit(1);
};
const atLeast = (v, min) =>
  v[0] > min[0] || (v[0] === min[0] && v[1] >= min[1]);

// ---- Node ----
const nodeVersion = process.versions.node.split(".").map(Number);
if (!atLeast(nodeVersion, MIN_NODE)) {
  fail(
    `Node.js ${process.versions.node} is too old (need ${MIN_NODE.join(".")} or newer).\n` +
      "  Install the LTS version from https://nodejs.org and open a new terminal.",
  );
}
console.log(`✔ Node.js ${process.versions.node}`);

// ---- Python: find a suitable interpreter ----
// On Windows the "py" launcher is the most reliable; "python" may open the Microsoft Store instead.
const candidates = IS_WINDOWS
  ? [
      ["py", ["-3"]],
      ["python", []],
      ["python3", []],
    ]
  : [
      ["python3", []],
      ["python", []],
    ];

let python = null;
for (const [cmd, pre] of candidates) {
  const r = spawnSync(
    cmd,
    [...pre, "-c", "import sys; print('%d.%d' % sys.version_info[:2])"],
    {
      encoding: "utf8",
    },
  );
  if (r.status !== 0 || !r.stdout) continue;
  const version = r.stdout.trim().split(".").map(Number);
  if (atLeast(version, MIN_PYTHON)) {
    python = { cmd, pre, version: r.stdout.trim() };
    break;
  }
  console.log(`  (skipping "${cmd}": Python ${r.stdout.trim()} is too old)`);
}
if (!python) {
  fail(
    `Python ${MIN_PYTHON.join(".")} or newer was not found.\n` +
      (IS_WINDOWS
        ? '  Install it from https://www.python.org/downloads/ (check "Add python.exe to PATH"),\n' +
          "  then close and reopen the terminal."
        : "  Install it (see README) and open a new terminal."),
  );
}
console.log(
  `✔ Python ${python.version} (${[python.cmd, ...python.pre].join(" ")})`,
);

// ---- Virtual environment ----
if (!existsSync(VENV_PYTHON)) {
  console.log("… creating virtual environment in .venv");
  const r = spawnSync(python.cmd, [...python.pre, "-m", "venv", VENV_DIR], {
    stdio: "inherit",
  });
  if (r.status !== 0) {
    rmSync(VENV_DIR, { recursive: true, force: true });
    fail(
      "Could not create the virtual environment.\n" +
        "  On Ubuntu/Debian run:  sudo apt install python3-venv   and try again.",
    );
  }
}
console.log("✔ Virtual environment (.venv)");

// ---- Python packages ----
console.log("… installing Python packages");
const pip = spawnSync(
  VENV_PYTHON,
  [
    "-m",
    "pip",
    "install",
    "--quiet",
    "--disable-pip-version-check",
    "-r",
    join(ROOT, "backend", "requirements.txt"),
  ],
  { stdio: "inherit" },
);
if (pip.status !== 0)
  fail("Installing Python packages failed (see the error above).");
console.log("✔ Python packages installed");
