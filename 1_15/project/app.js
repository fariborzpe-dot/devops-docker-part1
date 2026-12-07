// A tiny web server for exercise 1.15. It answers every request with a short text.
const http = require('http')
const port = process.env.PORT || 3000

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' })
  res.end('Hello from my homework container\n')
}).listen(port, () => console.log('listening on ' + port))
