// cPanel loads the startup file as CommonJS.
/* eslint-disable @typescript-eslint/no-require-imports */
const { createServer } = require("node:http");
const next = require("next");

const port = Number(process.env.PORT ?? 3000);
const app = next({ dev: process.env.NODE_ENV === "development", dir: __dirname });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer((request, response) => handle(request, response)).listen(port);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
