const { log } = require('console');
const http = require('http');
const fs = require('fs');

const port = process.env.port || 5000;

// const server = http.createServer(()=>{});
const server = http.createServer((req, res) => {

  res.setHeader('Content-Type', 'text/html');
  if (req.url == "/") {
    res.statusCode = 200;
    res.end('Hello World\n');
  } else if (req.url == "/about") {
    res.statusCode = 200;
    res.end('This is about us page\n');
  } else if (req.url == "/home") {
    res.statusCode = 200;
    const data = fs.readFileSync("index.html");
    res.end(data.toString());
  } else {
    res.statusCode = 200;
    res.end('Page not found\n');
  }
});

server.listen(port, () => {
  console.log(`server running at http://localhost:${port}/`);
});