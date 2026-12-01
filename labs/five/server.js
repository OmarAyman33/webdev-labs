const http = require('http');

function requestListener(req, res) {
  console.log(`Received Request with url '${req.url}'`);
  res.statusCode = 200;   
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello, World!\n');
}

const server = http.createServer(requestListener);

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});