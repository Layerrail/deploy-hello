const http = require("node:http");
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ ok: true, service: "deploy-hello", platform: "LayerRail Deploy", now: new Date().toISOString() }));
});
server.listen(process.env.PORT || 3000, () => console.log("deploy-hello listening"));
