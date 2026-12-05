// A Poem for the Last Message You Never Sent — entry program (program/v1).
// Writes one original poem deterministically to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const POEM = `I typed it at 2 a.m. — I'm sorry, I miss you —
and watched the cursor blink like a held breath.
Three dots, then nothing. I deleted it word by word,
each backspace a small door closing.

It lives in my drafts now, that message,
a pressed flower in the pages of my phone,
the only honest thing I ever wrote
and the only thing I never sent.

Some nights I open it again
and read it the way you never will:
the apology I rehearsed in the mirror,
the name I almost called out loud.

I tell myself the silence is kinder.
But silence never learned to type.
So here it stays — unsent, unspoken,
a stone in my pocket, smooth from touching,
the truest thing I never said.`;

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, POEM, "utf8");
