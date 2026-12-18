import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { app } from '../src/app.js';
import { startServer } from '../src/startServer.js';

// These tests run src/server.js as its own program, the same way `npm start` does.
const SERVER_FILE = join(import.meta.dirname, '..', 'src', 'server.js');
const cleanUps = [];

function runServer({ port, folder }) {
  const program = spawn(process.execPath, [SERVER_FILE], {
    cwd: folder,
    env: { ...process.env, PORT: String(port) },
  });
  cleanUps.push(() => program.kill());

  const run = { output: '' };
  program.stdout.on('data', (chunk) => (run.output += chunk));
  program.stderr.on('data', (chunk) => (run.output += chunk));
  run.exitCode = new Promise((resolve) => program.on('close', resolve));
  return run;
}

afterEach(() => {
  cleanUps.splice(0).forEach((cleanUp) => cleanUp());
});

describe('src/server.js', () => {
  it('stops with a clear message when the port is already in use', async () => {
    const otherProgram = await startServer(app, 0);
    cleanUps.push(() => otherProgram.close());
    const { port } = otherProgram.address();

    const run = runServer({ port, folder: process.cwd() });

    expect(await run.exitCode).toBe(1);
    expect(run.output).toContain(`Port ${port} is already in use.`);
  });

  it('serves the page when started from another folder', async () => {
    const run = runServer({ port: 0, folder: tmpdir() });

    // Keep checking the output until the server says where it is running.
    const url = await vi.waitFor(
      () => {
        const ready = run.output.match(/ready at (\S+)/);
        if (!ready) throw new Error('The server is not ready yet');
        return ready[1];
      },
      { timeout: 4000 },
    );
    const response = await fetch(url);

    expect(response.status).toBe(200);
  });
});
