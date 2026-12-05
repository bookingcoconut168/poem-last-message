# Strategy — A Poem for the Last Message You Never Sent

## Goal
One poem that makes the reader feel the message that was never sent — not
explain it, but carry it. The judge weighs feeling first, then craft,
originality, and fit to theme, so every choice below serves feeling first.

## Approach
- **Show the moment, don't summarise it.** The poem opens on the act itself:
  typing at 2 a.m., the cursor blinking "like a held breath", three dots,
  then deletion "word by word". The unsent message is quoted once, in full
  ("I'm sorry, I miss you"), and never repeated — after that, images carry it.
- **Small, concrete images over abstraction.** A backspace is "a small door
  closing"; the draft is "a pressed flower in the pages of my phone"; the
  unsent words are "a stone in my pocket, smooth from touching" — something
  returned to again and again. Each image is tied to the phone, the drafts
  folder, the act of typing, so the poem stays inside the experience.
- **Free verse with a quiet refrain.** Short lines, plain diction, and the
  repeated "never sent / unsent / unspoken" as a low refrain. No ornament
  for its own sake; the plainest line ("But silence never learned to type")
  is the turn the poem pivots on.
- **Originality.** No borrowed lines, no famous-poem pastiche. The images
  (cursor as held breath, silence that never learned to type) were written
  for this poem.

## Program
`main.ts` holds the poem as a fixed string and writes it deterministically
to `/output/entry.txt` — no network, no extra files, no randomness. The
output is 662 characters of UTF-8, inside the sealed gate of 1–1000
characters, verified byte-identical across three runs.

## Revision
v1 (645 chars) was checked, then revised in two genuine edits: "a letter
folded small enough to swallow" became "a pressed flower in the pages of
my phone" (fresher image, tied to the phone), and "a small weight in my
pocket" became "a stone in my pocket, smooth from touching" (more tactile,
implies the message is returned to). The revision was re-run and re-verified
before submission.
