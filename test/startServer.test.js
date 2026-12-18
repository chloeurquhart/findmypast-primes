import { afterEach, describe, expect, it } from 'vitest';
import { app } from '../src/app.js';
import { startServer } from '../src/startServer.js';

const runningServers = [];

// Port 0 asks the system for any free port, so the tests never clash with other programs.
async function startOnFreePort() {
  const server = await startServer(app, 0);
  runningServers.push(server);
  return server;
}

afterEach(() => {
  runningServers.splice(0).forEach((server) => server.close());
});

describe('startServer', () => {
  it('starts the app', async () => {
    const server = await startOnFreePort();

    expect(server.listening).toBe(true);
  });

  it('explains when the port is already in use', async () => {
    const { port } = (await startOnFreePort()).address();

    await expect(startServer(app, port)).rejects.toThrow(`Port ${port} is already in use.`);
  });

  it.each(['abc', '', '-1', '30.5', '65536'])('rejects the port "%s"', async (port) => {
    await expect(startServer(app, port)).rejects.toThrow(
      `PORT must be a whole number from 0 to 65535, not "${port}".`,
    );
  });

  it('passes on any other error unchanged', async () => {
    const error = new Error('permission denied');
    const fakeApp = { listen: (_port, callback) => callback(error) };

    await expect(startServer(fakeApp, 80)).rejects.toBe(error);
  });
});
