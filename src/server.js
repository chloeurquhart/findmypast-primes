import { app } from './app.js';
import { startServer } from './startServer.js';

try {
  const server = await startServer(app, process.env.PORT ?? 3000);
  console.log(`Prime tables are ready at http://localhost:${server.address().port}`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
