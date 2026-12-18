/**
 * Starts `app` listening on `port`. Resolves with the running server, or rejects
 * with a message that tells the person starting the app what to do next.
 */
export function startServer(app, port) {
  return new Promise((resolve, reject) => {
    if (!isValidPort(port)) {
      reject(new Error(`PORT must be a whole number from 0 to 65535, not "${port}".`));
      return;
    }

    // Express 5 calls this with an error if the server can't start.
    const server = app.listen(Number(port), (error) => {
      if (!error) {
        resolve(server);
      } else if (error.code === 'EADDRINUSE') {
        reject(new Error(`Port ${port} is already in use. Stop the program using it, or set PORT to another port (see the README).`));
      } else {
        reject(error);
      }
    });
  });
}

function isValidPort(port) {
  return /^\d+$/.test(String(port)) && Number(port) <= 65535;
}
