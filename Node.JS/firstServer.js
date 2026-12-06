const http = require("http");

const server = http.createServer();

server.on("request", (req, res) => {
  const pathname = req.url;
  if (pathname === "/") {
    res.write("hello backend domination, hahaha");
    res.end();
    return;
  }

  if (pathname === "/home") {
    res.write("welcome home, hahaha");
    res.end();
    return;
  }
});

server.listen(3000);
