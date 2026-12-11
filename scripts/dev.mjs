import { spawn } from 'node:child_process';

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const services = [
  { label: 'backend', args: ['run', 'dev', '--workspace=trinetra-backend'] },
  { label: 'website', args: ['run', 'dev:site'] },
  { label: 'kundli-app', args: ['run', 'dev', '--workspace=trinetra', '--', '--host', '0.0.0.0'] },
];

const children = services.map(({ label, args }) => {
  const child = spawn(npm, args, {
    stdio: 'inherit',
    env: process.env,
    shell: process.platform === 'win32',
  });
  child.on('error', (error) => {
    console.error(`[${label}] could not start: ${error.message}`);
    stopAll(1);
  });
  child.on('exit', (code, signal) => {
    if (code && code !== 0) {
      console.error(`[${label}] exited with code ${code}${signal ? ` (${signal})` : ''}`);
      stopAll(code);
    }
  });
  return child;
});

let stopping = false;
function stopAll(exitCode = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) {
    if (!child.killed) child.kill('SIGTERM');
  }
  process.exitCode = exitCode;
}

process.on('SIGINT', () => stopAll(0));
process.on('SIGTERM', () => stopAll(0));

console.log('Trinetra services starting:');
console.log('  Website:   http://localhost:5173');
console.log('  Kundli app: http://localhost:5174');
console.log('  Backend:   http://localhost:4000');
