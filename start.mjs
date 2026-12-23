// Локальный просмотр готовой сборки без установки зависимостей.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};
createServer(async (req, res) => {
  try {
    const path = new URL(req.url, "http://localhost").pathname;
    const file = extname(path) ? path : "/index.html";
    if (!/^\/[a-zA-Z0-9._/-]+$/.test(file) || file.includes(".."))
      throw Error();
    const contents = await readFile(new URL("./dist" + file, import.meta.url));
    res.writeHead(200, {
      "Content-Type": types[extname(file)] || "application/octet-stream",
    });
    res.end(contents);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
}).listen(4246, "127.0.0.1", () =>
  console.log("Полка — http://127.0.0.1:4246"),
);
