import { writeFileSync } from 'node:fs';
import process from 'node:process';

const entries = Object.entries(process.env)
  .filter(([key]) => key.startsWith('REACT_APP_'))
  .sort(([a], [b]) => a.localeCompare(b));

writeFileSync('dist/env.js', `window.env = ${JSON.stringify(Object.fromEntries(entries), null, 2)};\n`);
