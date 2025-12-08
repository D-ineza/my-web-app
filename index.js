const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('UWINEZA Divine WebApp Developed! and changes made');
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});