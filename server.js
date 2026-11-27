const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8"
};

function startServer(port) {
  const server = http.createServer((req, res) => {
    const rawPath = (req.url || "/").split("?")[0];
    let relPath;
    try {
      relPath = decodeURIComponent(rawPath);
    } catch {
      res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Bad Request");
      return;
    }

    if (relPath === "/") relPath = "/index.html";
    const filePath = path.resolve(ROOT, "." + relPath);
    if (!filePath.startsWith(ROOT + path.sep) && filePath !== ROOT) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Forbidden");
      return;
    }

    fs.stat(filePath, (err, stats) => {
      if (err || !stats.isFile()) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not Found");
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        "Content-Type": MIME[ext] || "application/octet-stream",
        "Cache-Control": "no-cache"
      });
      fs.createReadStream(filePath).pipe(res);
    });
  });

  server.on("error", (err) => {
    if (err.code === "EADDRINUSE" && port !== 0 && !process.env.PORT) {
      startServer(0);
      return;
    }
    console.error("Server error:", err.message);
    process.exit(1);
  });

  server.listen(port, "127.0.0.1", () => {
    const addr = server.address();
    console.log(`Portfolio running at http://127.0.0.1:${addr.port}`);
  });
}

const initialPort = process.env.PORT !== undefined ? Number(process.env.PORT) : 3000;
startServer(Number.isFinite(initialPort) ? initialPort : 3000);
