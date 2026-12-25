import { execFileSync } from "node:child_process";

export default function setup() {
  execFileSync("npx", ["astro", "build"], { stdio: "pipe" });
}
