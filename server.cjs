// Startup file for cPanel's "Setup Node.js App" (Phusion Passenger).
// Passenger loads this file with require(), so it has to be CommonJS (.cjs);
// it then starts the real server, which is an ES module.
try {
  process.loadEnvFile(require('node:path').join(__dirname, '.env')); // optional .env next to this file
} catch {
  // No .env file: the variables come from the cPanel interface instead.
}
import('./dist/server/entry.mjs');
