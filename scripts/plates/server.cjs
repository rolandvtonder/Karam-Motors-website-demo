// Local helper for the plate tool: serves tool.html, the original photos
// (scripts/plates/originals) and quad files, and saves edited JPEGs into
// public/stock. Binds to 127.0.0.1 only.
//   node scripts/plates/server.cjs   then open http://127.0.0.1:5191/?q=<quads>.json&save=1
const http = require('http')
const fs = require('fs')
const path = require('path')

const HERE = __dirname
const ORIG = path.join(HERE, 'originals')
const OUT = path.join(HERE, '..', '..', 'public', 'stock')
const PORT = 5191

const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg' }

http
  .createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0])
    if (req.method === 'POST' && url.startsWith('/save/')) {
      const rel = url.slice(6)
      if (!/^[a-z0-9-]+\/\d\d\.jpg$/.test(rel)) return res.writeHead(400).end('bad path')
      const chunks = []
      req.on('data', (c) => chunks.push(c))
      req.on('end', () => {
        fs.writeFileSync(path.join(OUT, rel), Buffer.concat(chunks))
        res.writeHead(200).end('ok')
      })
      return
    }
    let file
    if (url.startsWith('/orig/')) file = path.join(ORIG, url.slice(6))
    else file = path.join(HERE, url === '/' ? 'tool.html' : url.slice(1))
    if (!file.startsWith(HERE)) return res.writeHead(403).end()
    fs.readFile(file, (err, data) => {
      if (err) return res.writeHead(404).end()
      res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' })
      res.end(data)
    })
  })
  .listen(PORT, '127.0.0.1', () => console.log('plate tool on http://127.0.0.1:' + PORT))
