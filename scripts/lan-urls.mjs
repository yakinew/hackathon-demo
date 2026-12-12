// Prints the addresses other devices on the same network can use to reach this computer.
// Usage: node scripts/lan-urls.mjs <port>
import { networkInterfaces } from "node:os";

const port = process.argv[2] ?? "8000";

const addresses = Object.entries(networkInterfaces()).flatMap(([name, infos]) =>
  (infos ?? [])
    .filter((info) => info.family === "IPv4" && !info.internal)
    .map((info) => ({ name, address: info.address })),
);

console.log("\n  Open from a phone or another computer on the same network:");
if (addresses.length === 0) {
  console.log("    (no network connection found)");
}
for (const { name, address } of addresses) {
  console.log(`    http://${address}:${port}   (${name})`);
}
console.log("");
