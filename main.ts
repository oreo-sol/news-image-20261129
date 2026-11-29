// THE WORLD TODAY — news-image-20261129.
// Entry program: copies the cover image (entry.png, 1024x1024, 39 stories of
// Sunday 29 November 2026) to /output/entry.png. No network, deterministic.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, 'entry.png'), join(outDir, 'entry.png'));

// Gate self-check (the kit gate's limits): warn on stderr when the picture is
// past a cap, so a local run shows it before the entry is submitted.
import { statSync } from 'node:fs';

const picBytes = statSync(join(here, 'entry.png')).size;
if (picBytes > 1048576) console.error(`picture cap: entry.png is ${picBytes} bytes (max 1048576)`);
