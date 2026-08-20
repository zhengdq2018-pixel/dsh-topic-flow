/**
 * sync-preset.mjs — copy the locally authored preset back into the package.
 *
 * Runs automatically via `prepack` before `npm publish` / `npm pack`, so the
 * published artifact always carries your latest local edits under
 * `$DSH_HOME/.agent-presets/topic-flow/`.
 *
 * Direction: $DSH_HOME/.agent-presets/topic-flow/ -> package preset/.
 * This is the OPPOSITE of the installer (package -> $DSH_HOME).
 */
import { cp, rm } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const DSH_HOME = process.env.DSH_HOME ?? join(homedir(), ".dsh");
const presetId = process.env.PRESET_ID ?? "topic-flow";

const source = join(DSH_HOME, ".agent-presets", presetId);
const dest = fileURLToPath(new URL("../preset/topic-flow/", import.meta.url));

await rm(dest, { recursive: true, force: true });
await cp(source, dest, { recursive: true });
console.log(`dsh-topic-flow: synced ${source} -> ${dest}`);
