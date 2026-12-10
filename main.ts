import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "Your session expired. Sign in again to redo your 40-minute job application. For your convenience, we'll start with 'How do you handle setbacks?'";
const characterCount = Array.from(line).length;

if (!line.trim() || /[\r\n\u0085\u2028\u2029]/u.test(line) || characterCount < 1 || characterCount > 199) {
  throw new Error('Entry must be one nonblank line of 1–199 characters.');
}

const outputDir = process.env.OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');

// One line, 144 chars: the expired-session notice, rewritten to hurt.
