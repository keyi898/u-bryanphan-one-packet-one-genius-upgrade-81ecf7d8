// One Packet, One Genius Upgrade — entry program.
//
// Writes a single vivid sentence naming one kitchen-plausible upgrade
// that lifts a packet of instant noodles toward a restaurant bowl.
// Deterministic: no clock, no randomness, no network, no model calls.
// Output goes to $MAKEFUN_OUTPUT_DIR/entry.txt, falling back to /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Crisp the drained noodles in a smoking-hot oiled pan until their edges crackle and brown, then ladle the broth back over so the bowl arrives sizzling, smoky, silk-soft inside.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
