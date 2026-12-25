import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
};
const port = Number(process.env.PORT || 4173);

createServer(async (request, response) => {
  const path = request.url.split("?")[0];
  const file = path.endsWith("/") ? path + "index.html" : path;
  const type = types[extname(file)];
  if (
    !type ||
    !/^\/(?:original\/|lakeside\/|planner\/)?[\w-]+\.[a-z]+$/.test(file)
  ) {
    response.writeHead(404).end();
    return;
  }
  try {
    const content = await readFile("dist" + file);
    response.writeHead(200, {
      "Content-Type": type,
      "Cache-Control": "no-store",
    });
    response.end(content);
  } catch {
    response.writeHead(404).end();
  }
}).listen(port, "127.0.0.1", () =>
  console.log("http://127.0.0.1:" + port + "/"),
);
