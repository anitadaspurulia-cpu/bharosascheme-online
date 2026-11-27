import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const binName = process.argv[2];
const args = process.argv.slice(3);
const isWin = process.platform === 'win32';
const binPath = join(process.cwd(), 'node_modules', '.bin', isWin ? `${binName}.cmd` : binName);

const res = spawnSync(binPath, args, {
  stdio: 'inherit',
  shell: isWin,
  env: {
    ...process.env,
    ASTRO_TELEMETRY_DISABLED: '1'
  }
});

process.exit(res.status ?? 1);
