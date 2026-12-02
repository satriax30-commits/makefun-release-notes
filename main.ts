// makefun-release-notes — "Release Notes From Real Life"
// (u-mgwals-release-notes-from-real-life-d5b2f040)
//
// Writes ONE brutally honest changelog line (150 characters, single
// line, no trailing newline) to /output/entry.txt.
//
// Deterministic by design: the entry is a fixed string. No clock, no
// randomness, no network, no environment reads beyond the output dir
// override the harness itself provides. Every run writes byte-identical
// output.
//
// The line — why it is built this way:
//   * Reads as a real one-line release note: version tag, a named fix,
//     and an invented bug ID (BUG-2214), flat and factual throughout.
//   * The habit is the password the user keeps resetting — concrete,
//     everyday, and specific to this line alone.
//   * Three beats, twist last: the fix shipped, the user reset the same
//     password 9 times since Monday, and the "new" password is the old
//     one with a 7 at the end. The narrator is the butt of the joke.
//   * No metaphor, no simile, no motivational uplift, no explanation
//     of the joke. One specific number (9), one named thing (the
//     password), one concrete time (since Monday).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "v4.7.0 \u2014 Password reset flow: fixed (BUG-2214). " +
  "User has reset the same password 9 times since Monday. " +
  "New password: the old one, with a 7 at the end.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
