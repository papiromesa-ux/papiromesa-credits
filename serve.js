/* Servidor local para previsualizar los paneles.
   Uso:  node serve.js   (y abre http://localhost:8080)
   No se usa en producción: en GitHub Pages sobra. */
"use strict";

var http = require("http");
var fs = require("fs");
var path = require("path");

var root = __dirname;
var port = Number(process.env.PORT) || 8080;

var types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

http.createServer(function (req, res) {
  var clean = decodeURIComponent(req.url.split("?")[0]);
  if (clean.endsWith("/")) clean += "index.html";

  var file = path.join(root, path.normalize(clean));

  /* No salir de la carpeta del proyecto */
  if (file.indexOf(root) !== 0) {
    res.writeHead(403);
    res.end("403");
    return;
  }

  fs.readFile(file, function (err, data) {
    if (err) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      res.end("404");
      return;
    }
    res.writeHead(200, {
      "content-type": types[path.extname(file)] || "application/octet-stream"
    });
    res.end(data);
  });
}).listen(port, function () {
  console.log("PAPIROMESA · créditos");
  console.log("  http://localhost:" + port + "/");
  console.log("  http://localhost:" + port + "/web/");
  console.log("  http://localhost:" + port + "/games/");
});
