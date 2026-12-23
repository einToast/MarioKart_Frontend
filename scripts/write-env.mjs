import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';

const directory = process.argv[2] ?? 'dist';
const entries = Object.entries(process.env)
  .filter(([key]) => key.startsWith('REACT_APP_'))
  .sort(([a], [b]) => a.localeCompare(b));

writeFileSync(join(directory, 'env.js'), `window.env = ${JSON.stringify(Object.fromEntries(entries), null, 2)};\n`);
