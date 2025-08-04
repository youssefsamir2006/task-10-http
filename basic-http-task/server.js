const http = require('http');
const server = http.createServer((req, res) => {
  const { method, url } = req;

  res.setHeader('Content-Type', 'application/json');
  if (method === 'GET' && url === '/welcome') {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "Welcome" }));
  }

  else if (method === 'POST' && url === '/data') {
    let body = '';

    req.on('data', chunk => {
      body += chunk;
    });

    req.on('end', () => {
      try {
        const parsed = JSON.parse(body);
        const { name, age } = parsed;

        if (name && age) {
          res.writeHead(200);
          res.end(JSON.stringify({ message: `Hello ${name}, your age is ${age}` }));
        } else {
          res.writeHead(400);
          res.end(JSON.stringify({ error: "Missing 'name' or 'age'" }));
        }
      } catch (error) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: "Invalid JSON" }));
      }
    });
  }

  else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "not found" }));
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});