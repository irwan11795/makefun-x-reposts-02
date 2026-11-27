// main.ts — X Reposts 02 entry program.
// Copies POSTS.json from the repository root to the output directory.
// The output directory is a mount point on the grader: never remove it,
// clear only its contents.
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR;
const postsPath = existsSync(join(repoRoot, "POSTS.json"))
  ? join(repoRoot, "POSTS.json")
  : botDir
    ? join(botDir, "POSTS.json")
    : join(repoRoot, "POSTS.json");
if (!existsSync(postsPath)) {
  console.error(`POSTS.json not found at ${postsPath}`);
  process.exit(1);
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Clear only the output directory's contents (never the directory itself).
mkdirSync(outputDir, { recursive: true });
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

copyFileSync(postsPath, join(outputDir, "POSTS.json"));
