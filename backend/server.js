// Backend mẫu để thử giới hạn tài nguyên: /api/eat?mb=N cấp phát N MB; /api/burn?sec=S đốt CPU S giây
const http = require("http");
const hold = [];
http.createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  const send = (o) => { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(o)); };
  if (u.pathname === "/api/health") return send({ status: "ok" });
  if (u.pathname === "/api/eat") {
    const mb = Number(u.searchParams.get("mb") || 100);
    for (let i = 0; i < mb; i++) { const b = Buffer.alloc(1024 * 1024, 1); hold.push(b); }   // fill => thật sự chiếm RAM
    return send({ eaten_mb: hold.length });
  }
  if (u.pathname === "/api/burn") {
    const end = Date.now() + 1000 * Number(u.searchParams.get("sec") || 10);
    setTimeout(() => { while (Date.now() < end); }, 0);
    return send({ burning: true });
  }
  res.statusCode = 404; send({ error: "not found" });
}).listen(process.env.PORT || 8000, "0.0.0.0");
